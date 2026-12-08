---
title: "Creating an Echo Server in C"
date: 2026-10-05
draft: false
---
In this project, I'll be building an **echo server** by implementing the **echo protocol** defined by [RFC 862](https://www.rfc-editor.org/rfc/rfc862.html).

## What even is an Echo Server?

If you've every dabbled with the unix terminal you might be familiar with the `echo` command. Which simply prints whatever text you give it back to `STDOUT`.

```bash
[~]$ echo "hello"
hello
[~]$
```

An echo server works the same way. Just over the network using TCP and UDP on port 7.

The purpose of it was to test and measure network connectivity [^1]. However, better alternatives now exists for network diagnostics such as `ping` which uses **ICMP Echo Request/Reply**, making RFC 862 largely obsolete  and as a result, disabled by default on modern systems.

The purpose of this project, however, was to lay out the foundation of network programming and touching upon subjects like I/O Multiplexing, for that reason I've chosen something as simple as an Echo Server.

## Understanding RFC 862

RFC 862 (afaik) is one of the smallest protocol and can pretty much be summed up in 1 line:

> Send back whatever data is received on port 7 over TCP or UDP.

But easier said than done right?

## Part #1: TCP Socket

For a process to communicate over the network, we need to create a **socket**. A socket is a software endpoint that allows a process to send/receive data over a network.

We can do this using the `socket()` syscall, which returns a positive `int` handle the process can use to refer to the created socket. The handle is called a **socket descriptor**. 

<!--more-->

```c
int sockfd = socket();
if (sockfd < 0)
{
	perror("socket");
	return EXIT_FAILURE;
}
```

Now that we have a socket, we need an IP address and port to bind it to. Instead of specifying the IP address, we can initialize a `sockaddr_in` struct with out preferences and port and let the kernel decide what protocol-specific *local* address should be assigned.

> Since I'm keeping it simple, I've decided to go with IPv4 instead of IPv6, which we'd otherwise have to use `sockaddr_in6` for. And for an IP version-agnostic struct, we could use `sockaddr_storage`. Read more about it [here](https://beej.us/guide/bgnet/html/split/ip-addresses-structs-and-data-munging.html#ip-addresses-versions-4-and-6).

```c
struct sockaddr_in addr = {
	.sin_family = AF_INET;
	.sin_addr.s_addr = INADDR_ANY;
	.sin_port = htons(PORT);
}
```

Then we'll cast it to the generic structure `sockaddr` and bind it to the socket with `bind()`.

```c
if (bind(sockfd, (struct sockaddr *)&addr, sizeof(addr)) < 0)
{
    perror("bind");
    return EXIT_FAILURE;
}
```

The `listen()` syscall tells the kernel that the created socked isn't a client socket (default; that which invokes the `connect` syscall), but a passive socket which the kernel should accept incoming connection requests directed to the socket. (*UNIX Network Programming*, pg.104). 

```c
if (listen(sockfd, 10) < 0) 
{ 
	perror("listen"); 
	return EXIT_FAILURE;
}
```

The second argument is called the **backlog**, a.k.a the maximum number of connections the kernel should queue for the socket.

When a client calls the `connect` syscall, it initiates the [TCP three-way handshake](https://en.wikipedia.org/wiki/Transmission_Control_Protocol#Connection_establishment) by sending a `SYN` packet to the server. The kernel's TCP implementation then creates a new entry in the **incomplete connection queue** (`SYN_RCVD` state of the socket), which is responded with a `SYN/ACK` packet back to the client. The client finally finishes the handshake by sending the `ACK` packet to the server moving the entry from the incomplete connection queue to the **completed connection queue** (`ESTABLISHED` state of socket).

Finally we can call the `accept()` syscall, which returns the first entry in the completed queue to the process to work with. If the queue is empty, the process is put to sleep (**blocked**), until an entry is placed onto the completed queue.

```c showLineNumbers
for (;;)
{
	struct sockaddr_in client_addr;
	socklen_t client_addr_len = sizeof(client_addr);
	int connfd = accept(sockfd, (struct sockaddr *)&client_addr, &client_addr_len);
	if (clientfd < 0)
	{
		perror("accept");
		return EXIT_FAILURE;
	} 
	
	// TODO: handle connection
	
	close(connfd);
}
close (sockfd);
```

You'll notice the use of `client_addr` in line 3 and 5. This is because `accept` returns:

1. A socket descriptor made by the kernel for the current connection with the client which we assign to `connfd`.
2. The protocol address of the client process (accessed through a pointer to `client_addr`).
3. And the size of the address.

The connected socket `connfd` is closed each time through the loop, but the listening socket `sockfd` remains open for the lifetime of the server.  It's also important to close a socket with the `close()` syscall when we no longer require it, as by not doing so will result in the program leaking file descriptors.

Once we return the entry to the process we need a way to handle what the client has to send. In this case, by sending it back to the client! We can do thtis with the `recv` and `send` syscalls.

`recv` writes the received data into a buffer and returns the number of bytes read from the specific data stream. `send` reads `n` bytes from the same buffer and sends it back to the client.

```c
char buffer[1024];
ssize_t n;
while ((n = recv(clientfd, buffer, sizeof(buffer), 0)) > 0)
{
    send(clientfd, buffer, n, 0);
}
```

We can now try running our server and see what happens. We'll test the server on another terminal with:

```bash
nc 127.0.0.1 9001
```

![](./assets/tcp-echo-01.png)

Now that we have a running TCP echo server, we're introduced a problem. If Client A connected to the server, followed by Client B, what would happen if Client B tried communicating with the server before Client A could end its communication?

<!--<video src="/videos/tcp-prob.webm" width="100%" controls>
</video>-->

We can see the server never serves Client B's request, that is, until we terminal Client A's connection (`ctrl+c` on the terminal running it). This is because the process has been **blocked**. When we make the `recv` syscall, the kernel suspends/blocks the process, temporarily "putting it to sleep", until an external I/O event, in this case receiving data sent by the client, occurs. [^2]

We can approach this problem via **I/O multiplexing** with the `poll` syscall. We'll start by making an array of `struct pollfd` and initializing it with `-1`:

```c
struct pollfd fds[MAX_CONN + 1];

for (int i = 0; i < MAX_CONN + 1; i++)
{
  fds[i].fd = -1;
}
```

The `pollfd` struct contains 3 important members [^3]:

```c
struct pollfd
{
  int fd;
  short events;
  short revents;
}
```


[^1]: W. R. Stevens, B. Fenner, and A. M. Rudoff, _UNIX Network Programming, Volume 1: The Sockets Networking API_, 3rd ed. Addison-Wesley, 2004.

[^2]: Wikipedia contributors, "[Blocking (computing)](https://en.wikipedia.org/wiki/Blocking_%28computing%29)," *Wikipedia*, accessed October 16, 2026.

[^3]: Brian “Beej Jorgensen” Hall, *Beej's Guide to Network Programming*, https://beej.us/guide/bgnet/html/split/slightly-advanced-techniques.html#poll.
