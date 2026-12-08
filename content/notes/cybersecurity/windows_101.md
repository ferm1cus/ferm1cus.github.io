---
title: Windows Internals 101
---

## TL;DR

OS developed my Microsoft (MS). Released in Nov. 20, 1985. V1 was **MS-DOS** (graphical shell running on top of DOS - like KDE), then **Windows 95**, combining DOS core and graphical interface as a standalone OS. Then a bunch of whole stuff, 98, XP, Vista, 8, ..., up to **Win 11**.

Win Server (special server OS) out in 1993 w/ release of **Win NT 3.1 Advanced Server**. Many updates brought a bunch of new tech (e.g. a whole bunch of protocols like NTLM and other stuff) to facilitate admin tasks. **Win 2000** released with **Microsoft Management Console** and v1 of **Active Directory** (MS proprietary directory service) for distributed file sharing and other stuff which sysadmins could set up.  Then **Win Server 2003** w/ server roles, built-in firewalls, etc. then **2008** w/ Hyper-V virtualization software, ..., up to **Server 2019**, supporting Kubernetes (K8s), Linux containers, and advanced security stuff.

Newer came, older ones became depreciated and MS and security updates ended as it reach EOL. MS released OOB patches for some versions of Win because of SMBv1 vuln (EternalBlue). "Legacy" vers are still run by orgs with several misconfigs and vulns which attackers can exploit.

## Getting da good stuff

We can query the system for all da good stuff with PowerShell commands called **cmdlets (command-lets)**, in the PowerShell (which uses the **Verb-Noun** naming convention),

>[!note]
>A cmdlet is implemented in a .NET class (written in C#) and compiled into .NET assembly. PowerShell runtime invokes the cmdlets which returns a .NET object which we can pipe into another command to get all the goodies. 
>
>```powershell
>Get-Process | Select-Object Name, Id
>```
>
>E.g. `GetProcessCommand` class implements the `Get-Process` cmdlet which returns a `Process` object of every process, with the attributes `Name`, `Id`, `CPU`, `WS`, etc. `Select-Object` takes those objects and query them for specific attributes, in this case `Name` and `Id`. We'll get an output like this:
>
>```powershell
>Name          Id
>----          --
>chrome      8420
>notepad     3012
>explorer    1288
>```
>
>**Reference**: [Microsoft Learn: Cmdlet Overview](https://learn.microsoft.com/en-us/powershell/scripting/developer/cmdlet/cmdlet-overview?view=powershell-7.6)

We can use cmdlets to get instances of **WMI classes** (incoming jargon!).

```powershell
Get-WmiObject -Class win32_OperatingSystem | select Version,BuildNumber
```

>[!note]
>**Windows Management Instrumentation (WIM)** is a framework used to represent, store and query **management data** (especially in enterprise environments by sysadmins, not meant for end-users!) on a system running Windows. And a **WMI object** is an instance of a **WMI class** representing some kind of resource on the system (e.g. CPUs, RAM, BIOS/firmware, etc.). A **WMI class** is a blueprint for representing a resource without the actual information (think schema). We use `Get-CimInstance`/`Get-WmiObject` to retrieve these objects which we can pipe into other commands.
>
>*Want CPU load info? Easy!*
>
>```powershell
>Get-CimInstance Win32_Processor | Select-Object Name, LoadPercentage
>```
>
>WMI itself is also an implementation of **Web-Based Enterprise Management (WBEM)** which is the larger framework that defines how to manage information in an enterprise environment, part of that is *how* that information should be presented and queries which is defined by the **Common Information Model (CIM)** developed and maintained by the **Distributed Management Task Force (DMTF)**.
>
>Another important note is that WMI has it's own *"query language"* with SQL-like syntax called **WQL (WMI Query Language)** which WMI-related cmdlets (like `Get-WimInstance`) wrap around/abstracts. WQL is useful when we're working outside powershell with WMI, where cmdlets wouldn't be useful since we have no PowerShell runtime to invoke it. E.g. the WQL equivalent of the PowerShell command we ran above would be:
>
>```WQL
>SELECT Name, LoadPercentage FROM Win32_Processor
>```
>
>References: [Microsoft Learn: WMI](https://learn.microsoft.com/en-us/windows/win32/wmisdk/wmi-start-page),  [Microsoft Learn: About WMI](https://learn.microsoft.com/en-us/windows/win32/wmisdk/about-wmi)

### Wait, what about `Get-CimInstance?`

Ah, you might have notice that I used `Get-CmiInstance` instead of `Get-WmiInstance`. Up to now we talked about what WMI was and how we could use WMI-related cmdlets to query it for management information about a particular information.

At some point, Microsoft depreciated and completely replaced WMI-based cmdlets (`Get-WmiObjects`, `Set-WmiInstance`, `Invoke-WmiMethod`, `Remove-WmiObject`, etc.) with the more modern and CIM-compliant CIM-based cmdlets (`Get-CimInstance`, `Invoke-CimInstance`, `Set-CimInstance`, `Remove-CimInstance`, etc.). The decision came down to the **protocol** that was used to communicate to remote/local systems for management information, network compatibility and cross-platform support.

WMI cmdlets used the **Distributed Component Object Model (DCOM)** protocol to communicate with other machines over the network. When `Get-WmiObject` was run targeting a remote machine, DCOM "carried" the request over the network to the remote WMI service and brought back the result.

- One problem with this is, DCOM required dynamic port ranges for communication where it would be hard to predict what port it used, making it difficult to use through firewalls, since you'd have to open/allow a wide range of ports, which is a security risk.

- DCOM is also an extension of Microsoft's proprietary COM infrastructure, making it only accessible to Windows machines. This made it harder for it to be cross-platform and accessible via other machines (e.g. Linux).

CIM-based cmdlets however, were more standard-base making it more compatible with other machines and web-friendly, faster, and firewall-friendler using the **Web Service-Management (WS-Management)** protocol which runs on ports 5985 (HTTP) and 5986 (HTTPS).

>[!note]
>WS-Management is a (open industry standard) protocol developed by the DMTF. It is used for remotely exchanging management data with (remote) machines running the protocol over the internet. **Windows Remove Management (WinRM)** is Microsoft's built-in proprietary implementation of the WS-Management protocol, which also powers **PowerShell Remoting**. This is a native Windows feature providing administrators the ability to run PowerShell commands on remote computers via WinRM (Windows) or SSH (Linux, MacOS). Moreover, WinRM uses the **Simple Object Access Protocol (SOAP)** messaging protocol which acts as an XML wrapper around management data (request/response data). For example, a request to a remote machine like:
>
>```powershell
>Invoke-Command -ComputerName Server01 -ScriptBlock { Get-Process }
>```
>
>would look like:
>
>```xml
><Envelope>
 > <Header>
>    <To>http://Server01:5985/wsman</To>
>    <Action>RunCommand</Action>
>  </Header>
>  <Body>
>    <Command>Get-Process</Command>
>  </Body>
></Envelope>
>``` 
>
>wrapped in XML. PowerShell wraps the request in XML envelope (SOAP), send it over HTTP to remove machine port 5985, where WinRM on the other end will unwrap it and execute `Get-Process`, where it will then wrap the result back in XML and send back to the sender who's PowerShell will unwrap into objects.
>
>References: [Windows Remote Managment](https://learn.microsoft.com/en-us/windows/win32/winrm/portal), [WS-Management Protocol](https://learn.microsoft.com/en-us/windows/win32/winrm/ws-management-protocol)


## Remote Access via RDP

**Remote Desktop Protocol** allows us to remotely access a Windows-running machine over the network by specifying its IP address/hostname and the machine's password, provided it has RDP enabled. It uses port `3389`. Windows provide its own RDP Client, **Remote Desktop Connection** (`mstsc.exe`), which also allow IT admins to save profiles. From Linux-based machines we can use `xfreerdp` to access remotely access Windows-running machines via RDP. This is done by running:

```bash
xfreerdp /v:<targetIP> /u:<username> /p:<password>
```

During engagements, we're looking for these saved Remote Desktop Files (`.rdp`) to acccess remote machines.

## Windows Structure

The root directory/boot partition is `<drive_letter>:\` (commonly `C:\`), is where the OS is installed. It follows the structure:

```
C:\
├── hiberfil.sys
├── pagefile.sys
├── PerfLogs
├── Recovery
├── System Volume Information
├── ProgramData
├── Program Files
├── Program Files (x86)
├── swapfile.sys
├── Users
│   ├── Default
│   │   └── AppData
│   │       ├── Local
│   │       ├── LocalLow
│   │       └── Roaming
│   └── Public
└── Windows
    ├── SysWOW64
    ├── System
    └── System32
```


| Directory                 | Function                                                                                                                                           |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `C:\Windows`              | Where the OS is. System files, drivers, registry hives, executables, fonts, etc.                                                                   |
| `C:\Windows\System`       | Legacy 16-bit system folder for backwards compatibility, but mostly never used.                                                                    |
| `C:\Windows\System32`     | 64-bit system folder; contains all core DLLs, built in `.exe` tools (e.g. `notepad.exe`, `cmd.exe`), drivers, registery keys, etc.                 |
| `C:\Windows\SysWOW64`     | 32-bit compatibility files; allows 32-bit apps run on 64-bit machines for backwards compatibility.                                                 |
| `PerfLogs`                | Windows performance logs, mostly empty.                                                                                                            |
| `Program Files`           | Where 64-bit programs are installed on 64-bit systems.                                                                                             |
| `Program Files (x86)`     | Where 32-bit and 16-bit programs are installed on 64-bit systems.                                                                                  |
| `ProgramData`             | Hidden by default; contains app data required for apps to run shared across all users (per-user version is `AppData`).                             |
| `C:\Users`                | Contains user profiles (per-user goodies; think `/usr/user01/`).                                                                                   |
| `C:\Users\Default`        | Default user profile template; copied into user's starting profile folder.                                                                         |
| `C:\Users\Public`         | Shared folder accessible to all users on machine. Mirrors `C:\Users\User01` (e.g. `Public Desktop`, `Public Downloads`, `Public Documents`, etc.). |
| `C:\Users\User01\AppData` | Per-user config (think `~/.config/`)                                                                                                               |
| `...\AppData\Roaming`     | Machine-independent data that should follow user's profile across enterprise environment (e.g. app settings, custom dictinoaries).                 |
| `...\AppData\Local`       | Non-roaming data  specific to the computer itself and never synchronized across networks.                                                          |
| `...\AppData\LocalLow`    | Same as `Local` but for low integrity process (e.g. old Internet Explorer running in sandboxed mode).                                              |
User `tree` command to view files and subfolders:

```powershell
tree c:\ /f | more
```

## Misc: Firmware and Partitioning Schemes

>[!info]
>The **firmware** is a low-level software build into your computer's motherboard which your computer first runs when it's powered on. It does a bunch of hardware checks and searches for and runs the **bootloader**. The bootloader is another piece of software which initializes the computer's hardware and boots the OS into the memory.
>
>A **disk partitioning scheme** (e.g. MBR and GPT) decides how the entire disk is divided into **partitions**. What partitioning scheme you choose is up to you and independent of the firmware you run. When you run an OS installer, you're given a bunch of partitioning options which you can choose from, and the OS installer does all the disk partitioning work for you from the scheme you choose. 
>
>BUT, modern systems which runs on the **UEFI firmware** are recommended the **GPT** partitioning scheme. This ties into the limitations of the older **MBR partitioning scheme** which is capped at 4 partitions and a 2-TB addressing limit ($2^{32}$ sectors $\times$ $512$ bytes per sector = $2$ TB ), but modern computers/disks have far exceeded those limits with much larger storage which MBR wouldn't be able to work with, hence the successor GPT was made to solve those limitations.
>
>Now, the UEFI firmware needs to find the bootloader which it must run to boot the OS, and how it does this is by looking into a **FAT32-formatted** partition called the **EFI System Partition (ESP)** which is identified by a specific **GPT partition type flag**. This specific partition NEEDS to be **FAT32** because UEFI is literally designed to understand that specific filesystem, making it the native choice. Then inside the partition, the firmware searches for the bootloader and runs it. 
>
>While GPT partitioning is recommended, it doesn't mean we can't use MBR. We most certaintly can, and we do this with the help of a compatibility mode called the **Compatibility Support Module (CSM)**, which makes UEFI acts as it it's BIOS, but it's more of a legacy fallback and not recommended for modern systems.
>
>BIOS firmware is much different. It's older and *"simpler"*, in the sense that it doesn't need all that partitioning stuff. All it does is take one looking into the **Master Boot Record (MBR)** which is basically the first 512 bytes of the disk (a.k.a **Sector 0**), and part of that MBR is the 446-byte **Boot Code** whose job is to know where to find bootloader (by jumping over the metadata after it). The actual bootloader code will be stashed into an unpartitioned gap after the MBR which execution is then trasnferred to, to boot the OS. 

PHEW.
## Filesystem

>[!info]
>A **filesystem** is a software used by the OS to manage data on storage devices like SSDs. This includes how and where the data is stored (e.g. drive layout, directory structures, etc.), how the OS finds, reads, write and tracks the files and folders on the drive, what metadata are stored per file, and what extra features are supported (e.g. journaling (crash recovery), permission/ACLs, etc.). There are many types of em, FAT32, BTRFS, XFS, ex4, etc.

Windows have 5 of em; FAT12, FAT16, **FAT32**, **NTFS** and **exFAT**. FAT12 and 16 are depreciated.

### FAT32

FAT32 divides a disk into a bunch of regions, the main regions include:

1. The **Boot Sector**: a bunch of code which points the firmware to the bootloader. It also contains a bunch of reserved areas and a structure called the **BIOS Parameter Block** which stores a bunch of info about how many sectors on a volume, the number of bytes per sector, and the most important part, the **Root Directory Start Cluster**.
2. The **Data Area**: this is where all the files and directories go into. It's split into fixed-sized clusters (typically 4KB each), which files and directories are spread across. A **cluster** is sorta like a name given to a **block** to identify it. As a file is spread across several clusters, we need to find a way to keep track of those clusters containing the file contents and the start cluster. This is done with the **File Allocation Table (FAT)** which sits in the **FAT sector** right after the boot sector, and the **Root Directory** which sits at the start of the data area at cluster `2`, respectively. The root directory maps a file or directory name to the sector it starts at, along with a bunch of information about it.
3. The **FAT Sector**: essentially a giant array which stores cluster numbers with the logic of a linked list. *えええ?* (I'll come back to that).
4. A backup FAT sector: for backup and redundancy.

Okay, let's take an example, say we have 2 files, `notes.txt` (11 KB) and `logs.dat` (7 KB). Roughly, our root directory with these file entries would look like this:

| Filename    | Starting cluster number |
| ----------- | ----------------------- |
| `notes.txt` | 13                      |
| `logs.dat`  | 15                      |

We know each cluster is 4KB so our `notes.txt` will be spread across 3 clusters, say `13 -> 14 -> 18` and out `logs.dat` will be spread across 2 clusters `15 -> 19`. Then our FAT would look something like: 

| Cluster number | Next cluster number | Array notation         |
| -------------- | ------------------- | ---------------------- |
| 13             | 14                  | `FAT[13] = 15`         |
| 14             | 18                  | `FAT[14] = 18`         |
| 15             | 19                  | `FAT[15] = 19`         |
| 16             | ...                 | ...                    |
| 17             | ...                 | ...                    |
| 18             | 0x0FFFFFFF (EOF)    | `FAT[18] = 0x0FFFFFFF` |
| 19             | 0x0FFFFFFF (EOF)    | `FAT[19] = 0x0FFFFFFF` |
`0x0FFFFFFF` means that it's the EOF. This is part of a bunch of reserved value ranges:

| Value Range (hex)           | Meaning                                                                          |
| --------------------------- | -------------------------------------------------------------------------------- |
| `0x00000000`                | Free cluster - unused available for allocation.                                  |
| `0x00000002` - `0x0FFFFFEF` | Next cluster number (clusters which point to other clusters store these values). |
| `0xFFFFFFF0` - `0xFFFFFFF6` | Reserved values (not really that important).                                     |
| `0x0FFFFFFF7`               | Bad cluster - marks cluster as physically damaged, don't use it.                 |
| `0xFFFFFFF8` - `0xFFFFFFFF` | End of File (EOF) marker - last cluster in the chain.                            |
**Reference**: [Internals for Interns: FAT32](https://internals-for-interns.com/posts/fat32-filesystem/)
### New Technology File System (NTFS)

![](./assets/nah.gif)

Yeah so..... just read this [Internals for Interns: NTFS](https://internals-for-interns.com/posts/ntfs-filesystem/) *(I'll probably get to writing the rest of this some day, just not today)*. Moving on, **NTFS** is kinda the default now on newer systems, it's more robust and efficient (because of it's b-trees), has better support for metadata, better security (due to permissions which can be enforced on files and folders), supports very large partitions, has journaling/logging built-in and a bunch of other stuff. It however lacks in device and cross-platform compatibility which FAT32 shines in and older media does not support NTFS storage devices (e.g. cameras).

### NTFS Permissions

| Permission Type      | Description                                                                                                                                                                                                                                                                                                                                                                                |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Full Control         | Allows reading, writing, changing, deleting of files/folders.                                                                                                                                                                                                                                                                                                                              |
| Modify               | Allows reading, writing, and deleting of files/folders.                                                                                                                                                                                                                                                                                                                                    |
| List Folder Contents | Allows for viewing and listing folders and subfolders as well as executing files. Folders only inherit this permission.                                                                                                                                                                                                                                                                    |
| Read and Execute     | Allows for viewing and listing files and subfolders as well as executing files. Files and folders inherit this permission.                                                                                                                                                                                                                                                                 |
| Write                | Allows for adding files to folders and subfolders and writing to a file.                                                                                                                                                                                                                                                                                                                   |
| Read                 | Allows for viewing and listing of folders and subfolders and viewing a file's contents.                                                                                                                                                                                                                                                                                                    |
| Traverse Folder      | This allows or denies the ability to move through folders to reach other files or folders. For example, a user may not have permission to list the directory contents or view files in the documents or web apps directory in this example c:\users\bsmith\documents\webapps\backups\backup_02042020.zip but with Traverse Folder permissions applied, they can access the backup archive. |
Files and folders also inherit NTFS permissions of their parent folder, this makes it easy to manage them, otherwise we'd have to manually set up permissions and if we had thousands of files, this would be a nightmare. If we wanted to set up our own permissions on a file/folder instead of it inheriting it's parents permission, we can disable **permission inheritance** on the specific file/folder and set its permissions directly.

## Integrity Control Access Control List (icacls)

We can list out NTFS permissions on a specific directory by running `icalcs` from within the directory or `icalcs <DIRECTORY>`

