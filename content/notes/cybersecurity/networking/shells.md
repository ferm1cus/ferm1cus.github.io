---
title: "Shells & Payloads"
---

# Shells & Payloads

## What is a shell and why get one?

Program which provides user w/ interface to interact with OS via commands, and view outputs.

Program which you send commands to via a terminal/terminal emulator to do stuff. Acts as an interface to the operating system and gives direct access to the OS, system commands, and filesystem.

Common goal of a pentester is to gain remote control of the shell on a target computer. Once this is achieved, they can start enumerating system for attack vectors which allow them to escalate their privileges, pivot, transfer files, etc.

Also allows the attacker to **maintain persistence** on the system, giving more time to work (exfiltrate data, etc.). "Shell" here refers to the CLI of an OS and not the graphical shell; they're harder to detect than graphical ones, faster to navigate the OS & easier to automate actions (via bash scripts). Example of shells include:

1. Linux/MacOS: Bash (Bourne-Again Shell), Zsh (Z Shell), Fish (Friendly Interactive Shell), Ksh (Korn Shell), etc.
2. Windows: Command Prompt (cmd.exe), PowerShell, Bash (w/ WSL).

A **Terminal Emulator** is a program which provides a Graphical User Interface which allows a user to type commands and interact with a shell. Examples of these include:

1. Linux: Konsole, GhosTTY, Alacritty, GNOME Terminal, MATE Terminal, xterm, kitty
2. Windows: Windows Terminal, cmder, PuTTY
3. MacOS: Terminal, iTerm2

A **Command Line Interpreter** is a program which interprets instructions provided by the user for the operating system to process. A command-line interface is just a terminal emulator with a command line interpreter. 

## Bind & Reverse shells

Bind shell is a type of shell which binds to and opens up a communication port ("binding" the IP and port to a socket) to listen for incoming instruction from the attacker, allowing them to execute commands remotely. Here the attacker is a client and the target is the server. 

> ### Personal Note
> "Bind shell" is a bit misleading from a linguistic perpective, IMO. You'll find a lot of people refer to it as a "setup", type of connection or access technique, but I'll just give myself the benefit of the doubt and refert to it as a type of shell which binds to a port to listen for incoming connection. If only there was a universal definition of it ** **sigh** **.
>
> Another important distinction is that a bind shell isn't something that's necessarily initiated by an attacker. It could be something created by some program or by a network administrator or cron jobs, etc. 

To connect to a bind shell, we'd need a bind shell must be listening in the first place to send our payloads throught. And if there isn't one, we'd need to find a way to make this happen. The next is that the attacker would have to **be on the same IP subnet**, or on subnets that are **directly routed to each other w/o any form of Network Address Translation (NAT)** between them.  


Example:

```sh
$nc -lvnp 1337
Listening on 0.0.0.0 1337
```
