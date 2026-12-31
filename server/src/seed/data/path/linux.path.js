/** Linux track: the full course from the first command to running servers. Videos are made for this app and live in Google Drive > Linux. */
export const linuxSteps = [
  {
    slug: 'lx-what-is-linux',
    track: 'linux',
    order: 1,
    level: 'Basic',
    title: 'What is Linux?',
    goal: 'Explain what Linux is (kernel, distro, shell), choose a way to try it, and use the five tourist commands.',
    blocks: [
      {
        type: 'analogy',
        title: 'Think of it like this: Linux City',
        text: `The whole course is one story: Linux City. In each lesson you explore a new district.

Today you arrive as a tourist and learn five commands, in the order a tourist would use them:
- pwd: where am I?
- ls: look around.
- cd: go somewhere.
- echo: say something.
- whoami: who am I?

Where, look, go, say, who.

A car is the best picture of the layers: the kernel is the engine, a distro is the whole car (engine, seats, dashboard), and the shell is the steering wheel you use to talk to it.`,
      },
      {
        type: 'recipe',
        title: 'What Linux is, in six lines',
        text: `1. 1969: Unix is created at Bell Labs, built from small, simple tools.
2. 1983: the GNU project starts to build a free set of those tools.
3. 1991: Linus Torvalds writes the missing piece, the kernel, and shares it freely.
4. Kernel (Linux) + GNU tools + a package manager and defaults = a distribution (distro).
5. Debian family (Debian, Ubuntu, Mint) uses apt; Red Hat family (RHEL, Fedora, Rocky, Alma) uses dnf; Arch uses pacman; Alpine uses apk.
6. It is open source: anyone can read, change and share the code. About 90 percent of what you learn works on every distro. This course uses Ubuntu.`,
      },
      {
        type: 'recipe',
        title: 'Ways to try Linux safely',
        text: `- A virtual machine (VirtualBox, UTM): Linux in a window.
- WSL on Windows: a real Linux terminal in minutes (wsl --install in PowerShell).
- A small cloud server: also how real engineers practise.
- A Mac already has a Unix terminal; most commands match, with small differences.`,
      },
      {
        type: 'code',
        title: 'The five tourist commands',
        text: `user@linux:~$ pwd
/home/user
user@linux:~$ ls
Desktop  Documents  notes.txt
user@linux:~$ cd Documents
user@linux:~/Documents$ echo hello
hello
user@linux:~/Documents$ whoami
user

# Every command has the same shape:
#   command  option  argument
#   ls       -l      /etc
# Short option: -l   Long option: --help
# Help: ls --help      Manual: man ls
# Tab completes names; the up arrow brings back old commands.
# Linux is case sensitive: File and file are different.`,
      },
      {
        type: 'tip',
        title: 'Recall drill',
        text: `Without looking, write the five tourist commands and what each does. Then open a terminal and run all five. Remember the prompt: $ means a normal user, # means root (all powerful), ~ means your home folder.

The Linux way: everything is a file, small tools do one job each and are combined, and configuration is plain text.`,
      },
    ],
    mistakes: [
      'Thinking Linux is one product. Linux is the kernel; Ubuntu, Fedora and the others are distros built around it.',
      'Forgetting that Linux is case sensitive: Notes.txt and notes.txt are two different files.',
      'Running commands as root (a # prompt) when a normal user is enough.',
    ],
    watch: [['Lesson 01 - What is Linux', 'Linux Lesson 1 · about 8 minutes', 'Linux']],
    challenges: [],
  },
  {
    slug: 'lx-filesystem-map',
    track: 'linux',
    order: 2,
    level: 'Basic',
    title: 'The file system map',
    goal: 'Read the Linux directory tree, know what lives in each main folder, and write absolute and relative paths.',
    blocks: [
      {
        type: 'analogy',
        title: 'Think of it like this: six districts of Linux City',
        text: `Windows has separate drives (C:, D:). Linux has ONE tree that starts at the root, written /. Every file, program and device hangs somewhere on it.

Six districts cover almost everything you will touch:
- /home: Residents. Every user has a house (/home/sam). Your files live here.
- /etc: City hall. System settings, all as plain text files.
- /var: Warehouse. Things that keep changing: logs (/var/log), mail, caches, databases.
- /usr and /bin: Workshop. The programs themselves (bin = binaries).
- /tmp: Scrap yard. Temporary files, cleared at restart.
- /dev: Harbour. Devices appear here as files.

Mnemonic: Home · Etc · Var · Usr · Tmp · Dev.`,
      },
      {
        type: 'recipe',
        title: 'Bonus landmarks',
        text: `- /root: the root user's own home (the mayor lives apart).
- /proc: live information about processes and the CPU (a control room, not real files).
- /boot: what the computer needs to start, including the kernel.
- /opt: big optional software, one folder per product.
- /mnt and /media: where extra disks and USB sticks are attached.
- /dev/null throws away anything you send it; /dev/zero produces endless zeros.
- usr means Unix System Resources, not "user".`,
      },
      {
        type: 'recipe',
        title: 'Paths: writing an address',
        text: `- Absolute path: starts with /, works from anywhere. Example: /home/sam/photos
- Relative path: no leading /, starts from where you are. Example: photos/beach
- .  means here
- .. means one level up (the parent)
- ~  means your home folder
- -  means the folder you were just in (cd -)
- cd on its own goes straight home.`,
      },
      {
        type: 'code',
        title: 'Look around properly',
        text: `cd /                # go to the root
ls                  # the districts
ls -l               # long listing: permissions, owner, size, date
ls -a               # include hidden files (names starting with a dot)
ls -la              # both
tree -L 1 /         # draw the tree, one level (install tree first if needed)

cd /var/log         # absolute path
ls
cd ..               # up to /var
cd ~                # home
pwd                 # /home/<you>
cd -                # back to /var`,
      },
      {
        type: 'tip',
        title: 'Recall drill',
        text: `On a blank page, draw the root with six boxes and write one phrase in each: Home (your files), Etc (settings), Var (logs and changing data), Usr/Bin (programs), Tmp (temporary), Dev (devices). Then open a terminal, run cd / and ls, and visit each one.

Troubleshooting rule: a server misbehaves? Look in /var/log first. A setting to change? Look in /etc.`,
      },
    ],
    mistakes: [
      'Saving something important in /tmp. It is cleaned out at restart.',
      'Thinking /usr stands for "user". Your files are in /home, not /usr.',
      'Forgetting that a path starting with / is absolute, so cd /photos and cd photos go to different places.',
      'Not seeing hidden files because plain ls skips names that start with a dot. Use ls -a.',
    ],
    watch: [['Lesson 02 - The File System Map', 'Linux Lesson 2 · about 8 minutes', 'Linux']],
    challenges: [],
  },
  {
    slug: 'lx-files-folders',
    track: 'linux',
    order: 3,
    level: 'Basic',
    title: 'Files and folders: create, copy, move, delete',
    goal: 'Create, copy, move, rename and delete files and folders safely, and use wildcards.',
    blocks: [
      {
        type: 'analogy',
        title: 'Think of it like this: the construction site',
        text: `Five tools, each with a picture:
- mkdir: the crane. Builds a folder.
- touch: blank paper. Creates an empty file.
- cp: the photocopier. Copies; the original stays.
- mv: the moving truck. Moves, and renames.
- rm: the wrecking ball. Deletes. There is no recycle bin.

Build, Paper, Copy, Move, Demolish = mkdir, touch, cp, mv, rm.`,
      },
      {
        type: 'code',
        title: 'The five tools',
        text: `mkdir projects              # build a folder
mkdir a b c                 # three folders at once
mkdir -p app/src/css        # the whole chain at once

touch notes.txt             # empty file (or refresh its date stamp)
echo "hello" > notes.txt    # > replaces the file
echo "more" >> notes.txt    # >> adds to the end
cat notes.txt               # show the contents

cp notes.txt backup.txt     # cp SOURCE DESTINATION
cp notes.txt projects/      # copy into a folder
cp -r site site-backup      # -r: a folder and everything below it

mv notes.txt projects/      # move (original leaves)
mv old.txt new.txt          # rename = move to a new name

rm notes.txt                # delete a file, forever
rmdir empty/                # delete an EMPTY folder
rm -r folder/               # a folder and its contents
rm -i notes.txt             # ask first`,
      },
      {
        type: 'recipe',
        title: 'Wildcards and brace lists',
        text: `- *  matches anything:           ls *.txt
- ?  matches exactly one character: ls file?.txt  (file1, file2, not file10)
- {a,b,c} lists the options:      mkdir {a,b,c}

Golden rule: before deleting with a wildcard, run ls with the same pattern first. See exactly what will go, then swap ls for rm.`,
      },
      {
        type: 'recipe',
        title: 'Safety habits',
        text: `1. Look before you leap: pwd and ls.
2. Ask before acting: rm -i, mv -i, cp -i.
3. Make it talk: -v (verbose) prints what the command did.
4. Preview wildcards with ls first.
5. When in doubt, copy first and delete later.
Never type rm -rf unless you are 100 percent sure of the path.`,
      },
      {
        type: 'tip',
        title: 'Recall drill',
        text: `Write the five tools and one phrase each on a blank page: crane (mkdir), blank paper (touch), photocopier (cp), moving truck (mv), wrecking ball (rm).

Then practise: build a folder tree, copy it, rename the copy with mv, and delete the copy with rm -r. Check with ls after every step.`,
      },
    ],
    mistakes: [
      'Using rm and expecting a recycle bin. Deleted files are gone.',
      'Forgetting -r when copying or removing a folder.',
      'Using > when you meant >>, which replaces the whole file instead of adding to it.',
      'Running rm with a wildcard without previewing it with ls first.',
      'Putting spaces in file names, which then need quotes everywhere.',
    ],
    watch: [['Lesson 03 - Files and Folders', 'Linux Lesson 3 · about 7 minutes', 'Linux']],
    challenges: [],
  },
  {
    slug: 'lx-reading-files',
    track: 'linux',
    order: 4,
    level: 'Basic',
    title: 'Reading files: cat, less, head, tail, wc',
    goal: 'Choose the right command to view a file: all of it, page by page, its start, its end, live, or its size.',
    blocks: [
      {
        type: 'analogy',
        title: 'Think of it like this: the blueprint office',
        text: `Five readers, each with a picture:
- cat: the open book. Lays the whole file on the table.
- less: the scroll. You read it at your own speed.
- head: the top of the page. The first lines.
- tail: the bottom of the page. The last lines (and it can watch them live).
- wc: the clerk with a counter. Lines, words, characters.

All, Scroll, Top, Bottom, Count = cat, less, head, tail, wc.`,
      },
      {
        type: 'code',
        title: 'The five readers',
        text: `cat notes.txt             # the whole file
cat a.txt b.txt           # cat = concatenate: one after the other
cat -n notes.txt          # with line numbers

less /var/log/syslog      # scroll through a big file
#   Space = next page   b = previous page   arrow keys = one line
#   /word = search      n = next match      G = end   g = start
#   q = quit

head notes.txt            # first 10 lines
head -n 3 notes.txt       # first 3 lines
tail notes.txt            # last 10 lines
tail -n 20 app.log        # last 20 lines
tail -f /var/log/syslog   # FOLLOW: print new lines live (Ctrl+C to stop)

wc notes.txt              # lines  words  bytes
wc -l notes.txt           # lines only (the most used)
wc -w notes.txt           # words
wc -c notes.txt           # bytes`,
      },
      {
        type: 'recipe',
        title: 'Which reader for which job?',
        text: `- Small file, see everything: cat.
- Big file, read and search: less.
- How does it start? head.
- What happened most recently? tail.
- Watch it live: tail -f.
- How big is it? wc -l.`,
      },
      {
        type: 'tip',
        title: 'Recall drill',
        text: `On a blank page write the five readers, their pictures and one phrase each: cat (open book, all), less (scroll, q to quit), head (top, first lines), tail (bottom, last lines, -f follows), wc (clerk, counts).

Practice: run tail -n 5 on a file in /var/log, count its lines with wc -l, then open it with less and search for a word with /word.`,
      },
    ],
    mistakes: [
      'Using cat on a huge file and flooding the screen. Use less.',
      'Not knowing how to leave less. Press q.',
      'Forgetting that tail -f never ends by itself. Press Ctrl+C.',
      'Confusing head (start of the file) and tail (end of the file).',
    ],
    watch: [['Lesson 04 - Reading Files', 'Linux Lesson 4 · about 6 minutes', 'Linux']],
    challenges: [],
  },
  {
    slug: 'lx-permissions',
    track: 'linux',
    order: 5,
    level: 'Basic',
    title: 'Permissions: locks and keys',
    goal: 'Read ls -l permissions, convert them to numbers, and change them with chmod and chown.',
    blocks: [
      {
        type: 'analogy',
        title: 'Think of it like this: the apartment building',
        text: `Every file has three kinds of people and three keys.

People (u g o):
- Owner (u, user): the resident of the flat.
- Group (g): the team or family that shares the flat.
- Others (o): the strangers in the lobby.

Keys (r w x):
- r read: look inside.
- w write: change or delete.
- x execute: run it (a program).

On a folder: r lists what is inside, w adds or removes things, x lets you walk in (cd).

Number code: r = 4, w = 2, x = 1. Add up the keys you want, one digit each for owner, group, others.`,
      },
      {
        type: 'code',
        title: 'Reading a lock code',
        text: `$ ls -l notes.txt
-rwxr-xr-- 1 sam team 220 Dec 23 notes.txt

# - rwx r-x r--
# | |   |   |
# | |   |   others: read only            (4)
# | |   group: read + execute            (5)
# | owner: read + write + execute        (7)
# type: - file, d directory
#
# So this file is 754. A dash means that key is missing.`,
      },
      {
        type: 'code',
        title: 'chmod and chown',
        text: `chmod 644 notes.txt        # rw- r-- r--   normal file
chmod 755 script.sh        # rwx r-x r-x   program or folder
chmod 600 secret.key       # rw- --- ---   only you
chmod 700 private/         # rwx --- ---   private folder
chmod -R 755 site/         # -R: the folder and everything inside

chmod u+x file             # owner gets execute
chmod go-w file            # group and others lose write
chmod a+r file             # everyone can read
chmod u=rw,go=r file       # set exactly

sudo chown sam notes.txt           # change the owner
sudo chown sam:team notes.txt      # owner and group
sudo chgrp team notes.txt          # group only

# A script that "Permission denied"?
chmod +x run.sh
./run.sh                   # ./ means "the one in this folder"`,
      },
      {
        type: 'tip',
        title: 'Cheat sheet and recall drill',
        text: `644 normal files, 755 programs and folders, 600 secrets (passwords, SSH keys), 700 private folders. Never 777: it gives everybody every key.

On a blank page write: u g o (who), r w x (keys), 4 2 1 (numbers), chmod (change the lock), chown (change the owner). Then make a file, chmod it to 600, and check with ls -l.`,
      },
    ],
    mistakes: [
      'Using chmod 777 to "make it work". It opens the file to everyone. Find the missing key instead.',
      'Forgetting that a new script has no execute permission. Use chmod +x.',
      'Running ./script without the ./ and wondering why Linux cannot find it.',
      'Confusing chmod (the locks) with chown (the owner).',
      'Leaving SSH keys and passwords readable by others. Use 600.',
    ],
    watch: [['Lesson 05 - Permissions', 'Linux Lesson 5 · about 7 minutes', 'Linux']],
    challenges: [],
  },
  {
    slug: 'lx-users-groups-sudo',
    track: 'linux',
    order: 6,
    level: 'Basic',
    title: 'Users, groups and sudo',
    goal: 'Know who the users of a Linux machine are, manage users and groups, and use sudo safely.',
    blocks: [
      {
        type: 'analogy',
        title: 'Think of it like this: the town hall',
        text: `Linux City has three kinds of residents.

- The mayor: root, user number 0. It holds every key in the city.
- The residents: normal users, numbers from 1000. A home folder, and keys only for their own things.
- The city workers: system users such as www-data or mysql. They run programs; nobody logs in as them.

The register is /etc/passwd (one line per user, 7 fields). Passwords hide in the vault /etc/shadow (root only, scrambled). The clubs, called groups, are listed in /etc/group.

sudo means: borrow the mayor's keys for one command, then hand them back.`,
      },
      {
        type: 'code',
        title: 'Who am I?',
        text: `whoami                 # sam
id                     # uid=1000(sam) gid=1000(sam) groups=1000(sam),27(sudo),1001(team)
groups                 # sam sudo team

# one line of /etc/passwd, 7 fields separated by colons:
# sam:x:1000:1000:Sam Lee:/home/sam:/bin/bash
# name : password(x = in shadow) : uid : gid : info : home : shell`,
      },
      {
        type: 'code',
        title: 'Users, groups and sudo',
        text: `sudo adduser maya            # new user + home folder + password
passwd                       # change my own password
sudo userdel -r maya         # remove the user AND the home folder

sudo groupadd team           # create a group (a club)
sudo usermod -aG team maya   # add maya to it. -a means APPEND
groups maya                  # shows after her next login

sudo apt update              # run ONE command as root
su -                         # become root fully (prompt turns to #), leave with: exit

# sudo is logged here:
#   /var/log/auth.log`,
      },
      {
        type: 'tip',
        title: 'Good habits and recall drill',
        text: `1) Work as a normal user, sudo only when needed. 2) Least privilege: only the keys they need. 3) Read before you press Enter: sudo rm can wipe the system. 4) sudo is logged.

On a blank page write: root (uid 0), users (1000+), groups (usermod -aG), /etc/passwd (register) and /etc/shadow (vault), sudo (one command as root). Then run id, groups and sudo whoami.`,
      },
    ],
    mistakes: [
      'Forgetting -a in usermod -G. It replaces ALL of the user\'s groups with the new one.',
      'Working as root all day. One typo can damage the whole system. Use sudo for single commands.',
      'Running userdel -r without checking the name: it deletes the home folder and every file in it.',
      'Expecting a group change to work immediately. The user must log in again.',
      'Typing the root password at a sudo prompt. sudo asks for YOUR password.',
    ],
    watch: [['Lesson 06 - Users, Groups and Sudo', 'Linux Lesson 6 · about 7 minutes', 'Linux']],
    challenges: [],
  },
  {
    slug: 'lx-pipes-redirects',
    track: 'linux',
    order: 7,
    level: 'Basic',
    title: 'Pipes and redirects',
    goal: 'Redirect input, output and errors, and chain small tools together with the pipe.',
    blocks: [
      {
        type: 'analogy',
        title: 'Think of it like this: the water works',
        text: `Linux tools are small Lego bricks: each does one job. Pipes and arrows snap them together.

Every program has three pipes:
- 0 standard in: where input comes from (the keyboard).
- 1 standard out: where results go (the screen).
- 2 standard error: where complaints go (also the screen, but a separate pipe).

Arrows redirect them to files. The pipe | connects the output of one program to the input of the next, with no file in between.`,
      },
      {
        type: 'code',
        title: 'Redirects',
        text: `ls > files.txt            # output into a file. OVERWRITES it
echo one > log.txt
echo two >> log.txt       # >> APPENDS to the end
cat log.txt               # one, two

sort < names.txt          # feed a file in as input
ls missing 2> errors.txt  # errors (pipe 2) go to a file
ls > /dev/null            # throw the output away: the black hole
ls > all.txt 2>&1         # output AND errors into one file`,
      },
      {
        type: 'code',
        title: 'Pipes and a real pipeline',
        text: `ls | wc -l                # how many files?
ls | tee list.txt | wc -l # tee saves a copy AND passes it on

# who appears most often in names.txt?
cat names.txt | sort | uniq -c | sort -rn | head -n 2
#   3 sam
#   2 maya

# the bricks: sort (order), uniq (remove neighbouring repeats, so sort first),
# wc -l (count lines), head / tail (top / bottom), tee (copy + pass on)`,
      },
      {
        type: 'tip',
        title: 'Traps and recall drill',
        text: `One arrow overwrites without asking. Never read and write the same file in one command (sort f > f empties f first): write to f.new, then mv f.new f. Errors do not travel down a pipe unless you add 2>&1.

On a blank page write: the 3 pipes (0 in, 1 out, 2 error), > overwrite and >> append, < and 2>, the pipe |, and /dev/null. Then run ls | wc -l and ls > list.txt.`,
      },
    ],
    mistakes: [
      'Using > on a file you wanted to keep. It overwrites silently. Use >> to add.',
      'Running sort file > file. The shell empties the file before sort reads it, so you lose everything.',
      'Using uniq without sort first. It only removes repeats that sit next to each other.',
      'Expecting errors to go through a pipe. They still print on screen unless you merge them with 2>&1.',
      'Confusing | (pipe, program to program) with > (arrow, program to file).',
    ],
    watch: [['Lesson 07 - Pipes and Redirects', 'Linux Lesson 7 · about 6 minutes', 'Linux']],
    challenges: [],
  },
  {
    slug: 'lx-find-grep',
    track: 'linux',
    order: 8,
    level: 'Basic',
    title: 'Find and grep',
    goal: 'Find files by name, type, size and date with find, and search the text inside files with grep.',
    blocks: [
      {
        type: 'analogy',
        title: 'Think of it like this: the detective agency',
        text: `Two detectives work in Linux City.

- find is the tracker. It answers "Where is it?" It looks at the outside of files: name, type, size, date.
- grep is the reader. It answers "What does it say?" It opens files and shows the lines that contain your word.

find reads labels. grep reads words. Where? find. What? grep.`,
      },
      {
        type: 'code',
        title: 'find: track down files',
        text: `find . -name "notes.txt"        # . = start here, search every folder below
find /etc -name "*.conf"        # ALWAYS quote the pattern
find . -iname "readme*"         # ignore upper / lower case

find . -type f                  # files only      (-type d = directories only)
find . -size +10M               # bigger than 10 megabytes
find . -mtime -1                # changed in the last day

find / -name "*.log" 2>/dev/null   # hide the "permission denied" noise`,
      },
      {
        type: 'code',
        title: 'grep: read inside files',
        text: `grep error app.log          # every line containing "error"
grep -i error app.log       # -i  ignore case
grep -n error app.log       # -n  show line numbers
grep -c error app.log       # -c  count the matching lines
grep -v info app.log        # -v  invert: lines WITHOUT "info"
grep -rn "TODO" .           # -r  every file in a folder, with line numbers

# grep also filters pipes (lesson 7):
ls | grep notes
history | grep ssh
cat app.log | grep error | wc -l

# a real case: which SSH port?
find /etc -name sshd_config 2>/dev/null     # clue 1: where?
grep -n Port /etc/ssh/sshd_config           # clue 2: what? -> 14:#Port 22`,
      },
      {
        type: 'tip',
        title: 'Traps and recall drill',
        text: `Quote your patterns ("*.txt"), or the shell expands the star first. Run find WITHOUT -delete first, check the list, then add it. grep is case sensitive: add -i when unsure. Searching from / is slow: start deeper.

On a blank page write: find (where), grep (what), the flags -i -n -r, | grep (filter any output), and the find filters -type -size -mtime. Then find one of your own files and grep a word inside it.`,
      },
    ],
    mistakes: [
      'Leaving the pattern unquoted: find . -name *.txt. The shell may expand the star before find sees it.',
      'Adding -delete (or -exec rm) before looking at what find matches. It is permanent.',
      'Forgetting that grep is case sensitive. Error is not error. Add -i.',
      'Thinking "no output" from grep is an error. It only means nothing matched.',
      'Using find to search text inside files. find looks at names; use grep for the text.',
    ],
    watch: [['Lesson 08 - Find and Grep', 'Linux Lesson 8 · about 6 minutes', 'Linux']],
    challenges: [],
  },
  {
    slug: 'lx-editors',
    track: 'linux',
    order: 9,
    level: 'Basic',
    title: 'Editors: nano and vim',
    goal: 'Edit text files inside the terminal with nano, and survive and work in vim.',
    blocks: [
      {
        type: 'analogy',
        title: 'Think of it like this: the writing desk',
        text: `On a remote server there is no mouse and no windows, only a terminal. To change a config file you use a text editor that lives inside it. Linux City has two writing desks.

- nano: the notepad. Easy. Its shortcuts are shown at the bottom of the screen. Perfect for quick edits.
- vim: the control room. Powerful, keyboard only, and installed on nearly every server on Earth.

Use nano today, and learn the vim survival kit so you are never stuck on a strange machine.`,
      },
      {
        type: 'code',
        title: 'nano: the friendly desk',
        text: `nano notes.txt         # open (or create) a file

# In nano, ^ means the Ctrl key:
#   ^O  Write Out (save), then press Enter to confirm the name
#   ^X  Exit  (it asks Y / N if you have unsaved changes)
#   ^K  Cut the whole line      ^U  Paste it back
#   ^W  Search for a word       ^G  Help`,
      },
      {
        type: 'code',
        title: 'vim: modes, and the survival kit',
        text: `vim notes.txt          # you start in NORMAL mode: keys are COMMANDS

# Modes:   NORMAL  --i-->  INSERT (type text)  --Esc-->  NORMAL
#          NORMAL  --:-->  COMMAND (save and quit)
# Esc is home. When in doubt, press Esc.

:w        # write (save)
:q        # quit
:wq       # save and quit (the one you use most)
:q!       # quit WITHOUT saving (the ! means "I am sure")
# Stuck?  Esc Esc  :q!  Enter

# In NORMAL mode:
h j k l   # left down up right (arrow keys work too)
gg  G     # top / bottom of the file
dd  yy  p # delete line / copy line / paste below
u         # undo
/word     # search, then n for the next match
5dd       # numbers multiply: delete 5 lines

# Edit a file in 4 steps:  vim file -> i + type -> Esc -> :wq + Enter`,
      },
      {
        type: 'recipe',
        title: 'Editing a system file safely',
        text: `sudo cp /etc/hosts /etc/hosts.bak      # 1. backup first (cp, lesson 3)
sudo nano /etc/hosts                   # 2. edit with sudo (lesson 6)
# 3. check it, 4. only then restart the service
sudo cp /etc/hosts.bak /etc/hosts      # broke it? copy the backup back`,
      },
      {
        type: 'tip',
        title: 'Recall drill',
        text: `On a blank page write: nano (^O save, ^X exit), vim's 3 modes (normal, insert, command), i / Esc (in and out), :wq and :q!, and dd / yy / p. Then open a file in nano and in vim, and save it both ways.`,
      },
    ],
    mistakes: [
      'Typing in vim and seeing nothing sensible happen: you are in normal mode. Press i first.',
      'Pressing Ctrl+X in vim (that is nano). In vim: Esc, then :wq.',
      'Quitting vim with :q after changes: it refuses. Use :wq to save, or :q! to discard.',
      'Editing /etc files without sudo, then losing the changes (read-only).',
      'Changing an important config file without a backup copy first.',
    ],
    watch: [['Lesson 09 - Editors: nano and vim', 'Linux Lesson 9 · about 7 minutes', 'Linux']],
    challenges: [],
  },
  {
    slug: 'lx-processes',
    track: 'linux',
    order: 10,
    level: 'Intermediate',
    title: 'Processes: see, find and stop',
    goal: 'List running processes, find the one that is eating the machine, stop it safely, and run jobs in the background.',
    blocks: [
      {
        type: 'analogy',
        title: 'Think of it like this: the power plant',
        text: `A program is a recipe on the shelf. A process is a worker cooking it right now.

- The badge: every worker has a unique number, the PID (process ID).
- The parent: every worker was hired by another one. Type ls, and your shell is the parent.
- The first worker: PID 1, usually systemd. It starts everything else.
- Most workers are asleep, waiting for something to do. That is normal.

ps is a photo of the workers. top is the live camera. kill sends them a message.`,
      },
      {
        type: 'code',
        title: 'See them: ps and top',
        text: `ps                        # only the processes in this terminal
ps aux                    # everybody: USER  PID  %CPU  %MEM ... COMMAND
ps aux | grep firefox     # filter the long list
pgrep firefox             # just the PIDs
ps -p 4242                # is this one still there?

top                       # live view, busiest first
#   P  sort by processor     M  sort by memory     q  quit
nproc                     # how many cores do I have?
# load average: 4.10, 2.05, 0.90 = last 1, 5 and 15 minutes
# load 4 on 4 cores = fully busy. Much higher = a queue.`,
      },
      {
        type: 'code',
        title: 'Stop them: kill',
        text: `kill 4242                 # polite: please finish (it can save first)
kill -9 4242              # force: thrown out at once, nothing is saved
pgrep -l fire             # check who matches BEFORE using pkill
pkill firefox             # by name instead of number
# Ctrl + C                # stop the program in front of you`,
      },
      {
        type: 'code',
        title: 'The back room: background jobs',
        text: `./backup.sh &             # run in the background, get the prompt back
jobs                      # list background jobs
fg                        # bring one back to the front
# Ctrl + Z                # pause the running program...
bg                        # ...and let it continue in the background
nohup ./backup.sh &       # survives after you log out`,
      },
      {
        type: 'recipe',
        title: 'The machine is slow: four moves',
        text: `1. LOOK    top              -> the busiest process and its PID
2. ASK     kill PID         -> please stop
3. CHECK   ps -p PID        -> is it gone?
4. FORCE   kill -9 PID      -> only if it ignored you`,
      },
      {
        type: 'tip',
        title: 'Recall drill',
        text: `On a blank page write the five ideas: the badge (PID), the photo (ps aux), the live camera (top), the message (kill, kill -9) and the back room (&, jobs, fg, bg). Then run: sleep 100 & then jobs, then kill %1.`,
      },
    ],
    mistakes: [
      'Starting with kill -9. The program cannot clean up, and unsaved work is lost.',
      'Killing an old PID. Numbers are reused, so look it up again right before you kill.',
      'Using pkill without checking. It matches parts of names; run pgrep -l first.',
      'Adding sudo as soon as you see "Operation not permitted". That process is not yours: think first.',
      'Pressing Ctrl+Z to quit a program. That only pauses it. Use Ctrl+C to stop it.',
    ],
    watch: [['Lesson 10 - Processes', 'Linux Lesson 10 · about 6 minutes', 'Linux']],
    challenges: [],
  },
  {
    slug: 'lx-packages',
    track: 'linux',
    order: 11,
    level: 'Intermediate',
    title: 'Packages: install, update, remove',
    goal: 'Install, upgrade and remove software with a package manager, and know why update is not upgrade.',
    blocks: [
      {
        type: 'analogy',
        title: 'Think of it like this: the app store',
        text: `- A package is a box: the program, its files, and a label that says what else it needs.
- A repository is the warehouse: a server full of boxes, tested and signed by your distribution.
- The package manager is the clerk: it fetches the box, checks the signature and unpacks it in the right place.
- Dependencies are the other boxes it needs. The clerk brings them automatically.

The clerk works from a printed catalogue. apt update prints a fresh one. apt upgrade installs the newer versions.`,
      },
      {
        type: 'code',
        title: 'apt (Ubuntu and Debian)',
        text: `sudo apt update               # refresh the catalogue. Programs do NOT change
sudo apt upgrade              # install the newer versions

apt search process viewer     # find a package
apt show htop                 # read its label
sudo apt install htop         # install it (read the plan, then press Y)
sudo apt install git curl tree    # several at once
which htop                    # /usr/bin/htop

sudo apt remove htop          # program gone, system settings stay
sudo apt purge htop           # system settings gone too
sudo apt autoremove           # sweep out leftover dependencies
apt list --installed | grep htop`,
      },
      {
        type: 'code',
        title: 'The same job on other systems',
        text: `sudo dnf install htop         # Fedora, Red Hat
sudo pacman -S htop           # Arch
sudo apk add htop             # Alpine (often inside containers)
brew install htop             # Mac with Homebrew (no sudo)`,
      },
      {
        type: 'recipe',
        title: 'A complete visit',
        text: `1. REFRESH   sudo apt update
2. READ      apt show htop
3. INSTALL   sudo apt install htop
4. CHECK     which htop`,
      },
      {
        type: 'tip',
        title: 'Recall drill',
        text: `On a blank page write the five ideas: the box (package), the warehouse (repository), the catalogue (apt update), the shopping (apt install, apt remove) and the renewal (apt upgrade). Then run apt show htop, or brew info htop on a Mac.`,
      },
    ],
    mistakes: [
      'Thinking apt update installs new versions. It only refreshes the list; apt upgrade installs them.',
      '"Unable to locate package": the catalogue is old or the name is misspelled. Run apt update, then apt search.',
      '"Could not get lock": another update is running. Wait for it, do not delete the lock file.',
      'Pressing Y without reading the plan. Check what will be REMOVED.',
      'Pasting an install command from a random website with sudo. It can do anything to your system.',
    ],
    watch: [['Lesson 11 - Packages', 'Linux Lesson 11 · about 6 minutes', 'Linux']],
    challenges: [],
  },
  {
    slug: 'lx-first-script',
    track: 'linux',
    order: 12,
    level: 'Intermediate',
    title: 'Your first shell script',
    goal: 'Write a script, make it executable, run it, and use variables and arguments so it works for any input.',
    blocks: [
      {
        type: 'analogy',
        title: 'Think of it like this: the robot',
        text: `A script is a to-do list for a robot: a plain text file with one command on each line. The robot reads from top to bottom.

- The name plate: #!/bin/bash on line one says which program reads the file (the shebang).
- The power button: chmod +x gives the file its execute key. You press it once.
- The jar: a variable keeps a value under a label.
- The order: $1 is the first word you type after the script name.`,
      },
      {
        type: 'code',
        title: 'Build it and run it',
        text: `nano hello.sh

#!/bin/bash
# my first robot (a comment: the robot skips it)
echo "Hello, I am a robot"
date

# back at the prompt:
chmod +x hello.sh         # once
./hello.sh                # every time ( ./ = the file right here )`,
      },
      {
        type: 'code',
        title: 'Jars and orders: variables and arguments',
        text: `name="Sam"                # fill the jar: NO spaces around =
echo "Hello $name"        # double quotes open it   -> Hello Sam
echo 'Hello $name'        # single quotes do not    -> Hello $name
today=$(date +%F)         # keep the answer of a command

# ./order.sh pizza cola
# $0 = ./order.sh    $1 = pizza    $2 = cola    $# = 2
# ./order.sh "large pizza"   -> one argument, not two`,
      },
      {
        type: 'code',
        title: 'A useful robot: backup.sh',
        text: `#!/bin/bash
# copy a folder, add today's date
folder="$1"
today=$(date +%F)
cp -r "$folder" "$folder-$today"
echo "Saved $folder-$today"

# ./backup.sh notes   -> Saved notes-2026-12-25`,
      },
      {
        type: 'recipe',
        title: 'Every new script',
        text: `1. WRITE    nano name.sh, first line #!/bin/bash
2. POWER    chmod +x name.sh
3. RUN      ./name.sh
4. QUOTE    "$variable" everywhere`,
      },
      {
        type: 'tip',
        title: 'Recall drill',
        text: `On a blank page write the five parts: the to-do list (script), the name plate (#!/bin/bash), the power button (chmod +x), the jar ($name) and the order ($1). Then write hello.sh from memory and make it greet the name you pass: ./hello.sh Sam.`,
      },
    ],
    mistakes: [
      'Writing name = "Sam" with spaces. Bash looks for a command called name: "command not found".',
      'Leaving out the quotes. Write "$folder", or a name with a space becomes two words.',
      'Forgetting ./ in front. Bash searches only the folders in its PATH, not the one you are in.',
      '"Permission denied" on a new script: you forgot chmod +x.',
      'Running a script from a stranger without reading it. It can do anything you can do.',
    ],
    watch: [['Lesson 12 - Your First Script', 'Linux Lesson 12 · about 6 minutes', 'Linux']],
    challenges: [],
  },
  {
    slug: 'lx-if-for',
    track: 'linux',
    order: 13,
    level: 'Intermediate',
    title: 'Scripts that think: if, for, while',
    goal: 'Make a script check before it acts, choose between two roads, and repeat work over a list of files or arguments.',
    blocks: [
      {
        type: 'analogy',
        title: 'Think of it like this: the robot gets a brain',
        text: `- The traffic light: every command leaves an exit code. 0 is green (success), any other number is red.
- The fork in the road: if takes the then road on green, and the else road on red. fi closes the block.
- The question card: [ ... ] asks a question, such as "is this a file?".
- The conveyor belt: for takes the items of a list one by one.
- The countdown: while keeps going as long as the light is green.`,
      },
      {
        type: 'code',
        title: 'The light and the fork',
        text: `grep milk list.txt; echo $?     # milk found      -> 0
grep gold list.txt; echo $?     # nothing found   -> 1

#!/bin/bash
if [ -f "$1" ]; then
  echo "Found $1"
else
  echo "No file called $1"
fi`,
      },
      {
        type: 'code',
        title: 'The question card',
        text: `[ -f "$x" ]          # is it a file?
[ -d "$x" ]          # is it a directory?
[ -z "$x" ]          # is the text empty?
[ "$name" = "Sam" ]  # the same text?
[ "$n" -eq 5 ]       # numbers: -eq equal, -gt greater, -lt less
[ ! -d "$x" ]        # NOT a directory`,
      },
      {
        type: 'code',
        title: 'The belt and the countdown',
        text: `for name in Sam Mia Leo; do
  echo "Hello $name"
done

for f in *.txt; do echo "File: $f"; done     # every text file here
for n in {1..3}; do echo "Round $n"; done    # 1, 2, 3

count=3
while [ "$count" -gt 0 ]; do
  echo "$count"
  count=$((count - 1))      # forget this and it never ends: Ctrl + C
done
echo "Go"`,
      },
      {
        type: 'code',
        title: 'Both together: an honest backup.sh',
        text: `#!/bin/bash
today=$(date +%F)
for folder in "$@"; do              # "$@" = all the arguments
  if [ -d "$folder" ]; then
    cp -r "$folder" "$folder-$today"
    echo "Saved $folder"
  else
    echo "Skipped $folder: not a folder"
  fi
done

# ./backup.sh notes phtos photos
# Saved notes
# Skipped phtos: not a folder
# Saved photos`,
      },
      {
        type: 'tip',
        title: 'Recall drill',
        text: `On a blank page write the five parts: the light (exit code), the fork (if, then, else, fi), the card ([ -f ], [ -d ], -gt), the belt (for, in, do, done) and the countdown (while). Then write a loop from memory that greets three friends.`,
      },
    ],
    mistakes: [
      'Writing [5 -gt 3 ] without a space after the bracket: "[5: command not found".',
      'Using > to compare numbers in [ ]. It creates a file. Use -gt.',
      'Forgetting to close a block. Every if needs fi, every do needs done.',
      'Running a loop that deletes files without a dry run. Put echo in front of rm first and read the list.',
      'Writing $@ without quotes. Use "$@", or names with spaces fall apart.',
    ],
    watch: [['Lesson 13 - Decisions and Loops', 'Linux Lesson 13 · about 6 minutes', 'Linux']],
    challenges: [],
  },
  {
    slug: 'lx-safe-scripts',
    track: 'linux',
    order: 14,
    level: 'Intermediate',
    title: 'Scripts you can trust: functions and safe stops',
    goal: 'Write scripts that check first, fail loudly, stop at the first error, and clean up after themselves.',
    blocks: [
      {
        type: 'analogy',
        title: 'Think of it like this: safety training for the robot',
        text: `A script says: cd old-lgos, then rm *.txt. The folder name is mistyped, so cd fails. The robot stays where it is, and the next line deletes the files there. Five tools stop this:

- The toolbox: a function is a group of commands with a name.
- The emergency stop: exit 1 stops the script and leaves a red light.
- The loudspeaker: >&2 sends a message to the error channel.
- The safety belt: set -euo pipefail stops the robot at the first mistake.
- The cleaner: trap runs a command when the script ends.`,
      },
      {
        type: 'code',
        title: 'Functions, and "or else"',
        text: `greet() {
  echo "Hello $1"        # $1 = the first word given to the FUNCTION
}
greet Sam                # Hello Sam

fail() {
  echo "Error: $1" >&2   # the error channel: heard even when output goes to a file
  exit 1                 # stop now, red light
}
[ -d "$1" ] || fail "no folder called $1"     # || = or else`,
      },
      {
        type: 'code',
        title: 'The safety belt: line two of every script',
        text: `#!/bin/bash
set -euo pipefail
# -e         stop at the first command that fails
# -u         an unknown variable is an error, not an empty text
# pipefail   one failed part makes the whole pipe fail

# Allowed to fail (you ask on purpose):  if ...   and   ... || fail`,
      },
      {
        type: 'code',
        title: 'The final backup.sh',
        text: `#!/bin/bash
set -euo pipefail

fail() {
  echo "Error: $1" >&2
  exit 1
}

[ $# -eq 1 ] || fail "usage: ./backup.sh folder"
[ -d "$1" ]  || fail "no folder called $1"

cp -r "$1" "$1-$(date +%F)"
echo "Saved $1"`,
      },
      {
        type: 'code',
        title: 'The cleaner and the microscope',
        text: `tmp=$(mktemp)                    # a fresh temporary file
trap 'rm -f "$tmp"' EXIT         # removed at the end, also after an error

bash -n script.sh                # check the grammar, run nothing
bash -x script.sh                # run it and show every command with a +
shellcheck script.sh             # a teacher with a red pen (apt install shellcheck)`,
      },
      {
        type: 'recipe',
        title: 'The order of a good script',
        text: `1. BELT     set -euo pipefail
2. TOOLS    functions at the top
3. GUARDS   check the arguments, or else fail
4. WORK     only now change something
5. CLEAN    trap removes temporary files`,
      },
      {
        type: 'tip',
        title: 'Recall drill',
        text: `On a blank page write the five tools: the toolbox (name() { ... }), the emergency stop (exit 1), the loudspeaker (>&2), the safety belt (set -euo pipefail) and the cleaner (trap ... EXIT). Then add the belt to an old script, mistype a variable on purpose, and watch it stop.`,
      },
    ],
    mistakes: [
      'Putting set -e too low. It protects only the lines below it, so write it on line two.',
      'Calling a function above the place where it is written: "command not found".',
      'Hiding every error with 2>/dev/null or || true. You never learn what broke.',
      'Testing a new script on real files. Use a practice folder first.',
      'Writing cd folder and then rm without the belt or a guard. If cd fails, rm runs in the wrong place.',
    ],
    watch: [['Lesson 14 - Scripts You Can Trust', 'Linux Lesson 14 · about 6 minutes', 'Linux']],
    challenges: [],
  },
  {
    slug: 'lx-disks',
    track: 'linux',
    order: 15,
    level: 'Intermediate',
    title: 'Disks: who is eating my space?',
    goal: 'Find out how full a disk is, which folder or file fills it, and how to connect and disconnect a disk safely.',
    blocks: [
      {
        type: 'analogy',
        title: 'Think of it like this: the disk detective',
        text: `The message is "No space left on device". The detective has five tools:

- The fuel gauge, df: how full is each disk?
- The scale, du: how heavy is this folder?
- The map, lsblk: which disks and partitions are there?
- The door, mount: connects a disk to a folder in the one Linux tree. umount closes it.
- The standing order, /etc/fstab: doors that come back after a restart.`,
      },
      {
        type: 'code',
        title: 'The gauge and the scale',
        text: `df -h                        # every disk: Size, Used, Avail, Use%, Mounted on
du -sh Downloads             # -s one total, -h human-readable
du -sh * | sort -h           # weigh everything here, heaviest at the bottom
find ~ -size +500M           # single files bigger than 500 MB`,
      },
      {
        type: 'code',
        title: 'The map and the door',
        text: `lsblk                        # sda = first disk, sda1 = its first partition
                             # (on a Mac: diskutil list)
sudo mkdir -p /mnt/usb
sudo mount /dev/sdb1 /mnt/usb
ls /mnt/usb
sudo umount /mnt/usb         # no "n" after the u. Then pull out the stick`,
      },
      {
        type: 'code',
        title: 'The standing order: /etc/fstab',
        text: `# which disk     which folder  type  options          dump, check
UUID=3f1c...     /mnt/data     ext4  defaults,nofail  0 2

sudo blkid                            # shows the UUID of each partition
sudo cp /etc/fstab /etc/fstab.bak     # a copy first
sudo mount -a                         # test BEFORE you restart`,
      },
      {
        type: 'recipe',
        title: 'No space left: four moves',
        text: `1. LOOK     df -h                               which disk is full?
2. WEIGH    sudo du -sh /* | sort -h            the heaviest folder
3. DEEPER   sudo du -sh /var/log/* | sort -h    one floor at a time
4. EMPTY    sudo truncate -s 0 /var/log/app.log

Then ask WHY that program was writing so much.`,
      },
      {
        type: 'tip',
        title: 'Why truncate and not rm?',
        text: `If a program still has a log file open, rm removes only the name. The space comes back when the program closes the file, so df still says "full". truncate -s 0 empties the file and frees the space at once.

Recall drill: on a blank page write the five tools: the gauge (df -h), the scale (du -sh), the map (lsblk), the door (mount, umount) and the standing order (/etc/fstab).`,
      },
    ],
    mistakes: [
      'Pulling out a USB stick without umount. Linux may still be writing.',
      '"target is busy": your own terminal is often inside that folder. Type cd ~ and try again.',
      'Deleting big folders in /var or /usr by hand. Start with sudo apt clean, old downloads and the trash.',
      'Running mkfs on the wrong disk. It erases everything, so check lsblk twice.',
      'Restarting after editing /etc/fstab without testing it with sudo mount -a.',
    ],
    watch: [['Lesson 15 - Disks and Free Space', 'Linux Lesson 15 · about 6 minutes', 'Linux']],
    challenges: [],
  },
  {
    slug: 'lx-network',
    track: 'linux',
    order: 16,
    level: 'Intermediate',
    title: 'Networking: is it me or the internet?',
    goal: 'Read your own address, look up names, test connections and ports, and find exactly where a connection breaks.',
    blocks: [
      {
        type: 'analogy',
        title: 'Think of it like this: the post office',
        text: `- My address, ip a: every computer in a network has an IP address, such as 192.168.1.23.
- The phone book, DNS: it turns a name like example.com into a number. dig asks it.
- The ball, ping: throw it at an address. If it comes back, somebody is there.
- The flat numbers, ports: the address is the building, the port is the flat. ss shows who is listening.
- The letter, curl: send a request to a web server and read the answer.`,
      },
      {
        type: 'code',
        title: 'My address and the way out',
        text: `ip -br a                     # -br = brief
# lo    UNKNOWN  127.0.0.1/8         myself, also called localhost
# eth0  UP       192.168.1.23/24     my network card (private address)

ip route                     # default via 192.168.1.1  = my router
# On a Mac: ifconfig, and netstat -rn`,
      },
      {
        type: 'code',
        title: 'Names and balls',
        text: `dig +short example.com       # name in, number out (sudo apt install dnsutils)
cat /etc/hosts               # the private notebook, normally read first

ping -c 3 1.1.1.1            # three balls. Without -c: stop with Ctrl + C
# time=17.4 ms               how long the ball was flying
# 0% packet loss             all balls came back`,
      },
      {
        type: 'code',
        title: 'Ports and letters',
        text: `# 22 ssh    80 web    443 secure web
sudo ss -tlnp                # who is listening here: port and program
# 0.0.0.0:80      anyone may connect
# 127.0.0.1:5432  only this computer
# (on a Mac: lsof -iTCP -sTCP:LISTEN)

curl https://example.com     # the whole page
curl -I https://example.com  # only the headers
curl localhost:3000          # test your own app
# 2xx good   3xx moved   4xx your side   5xx their side`,
      },
      {
        type: 'recipe',
        title: 'It does not load: from the inside to the outside',
        text: `1. ME         ip -br a                     do I have an address?
2. ROUTER     ping -c 3 192.168.1.1        (the address from ip route)
3. INTERNET   ping -c 3 1.1.1.1
4. NAME       dig +short example.com
5. WEBSITE    curl -I https://example.com

The first step that fails is your problem.`,
      },
      {
        type: 'tip',
        title: 'Recall drill',
        text: `Refused or timed out? Refused = the building is there, but no program listens on that port. Timed out = no answer at all, often a firewall or a wrong address.

On a blank page write the five tools: ip a, dig, ping, ss -tlnp and curl, each with the question it answers. Then run the five steps against your favourite website.`,
      },
    ],
    mistakes: [
      'Thinking a server is dead because ping gets no answer. Some servers ignore ping; try curl -I.',
      '"Address already in use": another program has that port. Find it with sudo ss -tlnp.',
      'Listening on 127.0.0.1 and wondering why nobody else can connect.',
      'Opening every port to the world. A database should not listen on 0.0.0.0 without a good reason.',
      'Saying "the internet is down" when only DNS is broken. Test a number first: ping -c 3 1.1.1.1.',
    ],
    watch: [['Lesson 16 - How Computers Talk', 'Linux Lesson 16 · about 6 minutes', 'Linux']],
    challenges: [],
  },
  {
    slug: 'lx-ssh',
    track: 'linux',
    order: 17,
    level: 'Intermediate',
    title: 'SSH: work on a computer far away',
    goal: 'Log in to a remote server with a key, copy files both ways, and set up short names for your servers.',
    blocks: [
      {
        type: 'analogy',
        title: 'Think of it like this: the secret tunnel',
        text: `- The tunnel, ssh: an encrypted connection from your terminal to another computer. What you type runs over there.
- The key maker, ssh-keygen: makes a pair. The public key (.pub) is a padlock you may give to everybody. The private key opens it and never leaves your computer.
- The padlock on the door, ssh-copy-id: puts your public key on the server.
- The courier, scp and rsync: carry files through the tunnel.
- The speed dial, ~/.ssh/config: a short name for a long address.`,
      },
      {
        type: 'code',
        title: 'Open the tunnel',
        text: `ssh sam@203.0.113.10         # who @ where
# first visit: compare the fingerprint, then type yes
# the prompt changes:  sam@server:~$   = you are over there
exit                         # home again (or Ctrl + D)`,
      },
      {
        type: 'code',
        title: 'Keys instead of passwords',
        text: `ssh-keygen -t ed25519        # makes the pair. Add a passphrase!
# ~/.ssh/id_ed25519          the private key: secret, stays at home
# ~/.ssh/id_ed25519.pub      the padlock: may travel

ssh-copy-id sam@203.0.113.10 # hang the padlock on the server
ssh sam@203.0.113.10         # no server password any more

# Later, on the server, in /etc/ssh/sshd_config:
#   PasswordAuthentication no
# First test your key in a SECOND window, or you lock yourself out.`,
      },
      {
        type: 'code',
        title: 'The courier',
        text: `scp report.pdf sam@server:/home/sam/     # here -> there (mind the colon)
scp sam@server:app.log .                 # there -> here ( . = right here )

rsync -avn photos/ sam@server:photos/    # -n: only show what would happen
rsync -av  photos/ sam@server:photos/    # copies only what has changed
# photos/ = the contents of the folder     photos = the folder itself`,
      },
      {
        type: 'code',
        title: 'The speed dial: ~/.ssh/config',
        text: `Host web
    HostName 203.0.113.10
    User sam
    IdentityFile ~/.ssh/id_ed25519

# now simply:
#   ssh web
#   scp report.pdf web:
#   rsync -av photos/ web:photos/`,
      },
      {
        type: 'tip',
        title: 'Recall drill',
        text: `The one sentence to keep: the padlock travels, the key stays at home.

On a blank page write the five parts: the tunnel (ssh), the key maker (ssh-keygen), the padlock (ssh-copy-id), the courier (scp, rsync) and the speed dial (~/.ssh/config). Then make your own key pair and look at both file names.`,
      },
    ],
    mistakes: [
      'Sending the private key. Only the .pub file may travel. If the private key leaked, make a new pair and remove the old public key from every server.',
      '"Permissions are too open": run chmod 600 ~/.ssh/id_ed25519.',
      'Typing rm or reboot in the wrong window. Read the prompt first: laptop or server?',
      'Ignoring "REMOTE HOST IDENTIFICATION HAS CHANGED". Ask why first; only then run ssh-keygen -R with the host name.',
      'Starting a long job over ssh and closing the laptop. Use nohup or tmux, or the job stops with the connection.',
    ],
    watch: [['Lesson 17 - Work Far Away with SSH', 'Linux Lesson 17 · about 6 minutes', 'Linux']],
    challenges: [],
  },
  {
    slug: 'lx-cron',
    track: 'linux',
    order: 18,
    level: 'Intermediate',
    title: 'Cron: work while you sleep',
    goal: 'Let the computer run your scripts on a schedule, and find out why a job did not run.',
    blocks: [
      {
        type: 'analogy',
        title: 'Think of it like this: the night worker',
        text: `- The notebook, crontab -e: one line is one job. Cron looks into it once a minute.
- The alarm clock, five fields: minute, hour, day, month, weekday.
- The map, full paths: the night worker does not know your settings, so write /usr/local/bin/node, not node.
- The diary, >> log 2>&1: keeps the output and the errors.
- The morning check: tail the log, and journalctl -u cron to see if the job started at all.`,
      },
      {
        type: 'code',
        title: 'The notebook',
        text: `crontab -e      # edit your jobs
crontab -l      # list them
crontab -l > my-crontab.txt    # keep a copy!
# crontab -r removes ALL jobs without asking (r is next to e)`,
      },
      {
        type: 'code',
        title: 'The alarm clock',
        text: `# minute  hour  day  month  weekday   (0 or 7 = Sunday, 1 = Monday)
* * * * *        every minute
*/10 * * * *     every ten minutes
0 3 * * *        every night at 03:00
0 9 * * 1        Mondays at 09:00
30 8 * * 1-5     Monday to Friday at 08:30
0 0 1 * *        midnight, first day of the month
@reboot          once, when the computer starts
# If day AND weekday are both set, the job runs when EITHER of them fits.`,
      },
      {
        type: 'code',
        title: 'The night backup',
        text: `#!/bin/bash
# /home/sam/backup.sh      (chmod +x backup.sh)
set -euo pipefail
cd "$HOME"
mkdir -p backups
cp -r site "backups/site-$(date +%F)"
echo "$(date '+%F %R') backup ok"

# the line in crontab -e:
# 0 3 * * * /home/sam/backup.sh >> /home/sam/backup.log 2>&1
#
# Test order: by hand, then with a time two minutes from now, then 03:00.
# Delete old copies from time to time, or they fill the disk (lesson 15).`,
      },
      {
        type: 'code',
        title: 'It did not run. Why?',
        text: `tail backup.log             # what did the script say?
journalctl -u cron          # did cron start it? (crond on Fedora)
timedatectl                 # which clock does the server use? Often UTC
which node                  # the full path for your crontab line

# only one copy at a time:
# */10 * * * * flock -n /tmp/sync.lock /home/sam/sync.sh`,
      },
      {
        type: 'tip',
        title: 'Recall drill',
        text: `The one sentence to keep: minute, hour, day, month, weekday; and the night worker knows nothing.

On a blank page write the five things: notebook (crontab -e), alarm clock (five fields), map (full paths), diary (>> log 2>&1), morning check (tail, journalctl). Then add one line: * * * * * date >> ~/night.log . Watch the file for three minutes and remove the line again. On a Mac, cron may first need permission in the privacy settings, so a Linux machine is easier for practice.`,
      },
    ],
    mistakes: [
      'Writing * 3 * * * when you mean once at three. The star in the minute field makes it run 60 times. Write 0 3 * * *.',
      'It works by hand but not in cron: use full paths, and cd into the right folder first.',
      'Using % in the crontab line. There it means a new line. Put the date command into the script, or write \\% .',
      'Expecting cron to catch up. If the computer was off, the job is skipped. Use anacron or a systemd timer for laptops.',
      'Never reading the log. Try to restore one backup, or you do not know that it works.',
    ],
    watch: [['Lesson 18 - Work While You Sleep', 'Linux Lesson 18 · about 6 minutes', 'Linux']],
    challenges: [],
  },
  {
    slug: 'lx-archives',
    track: 'linux',
    order: 19,
    level: 'Intermediate',
    title: 'Archives: pack the suitcase',
    goal: 'Pack a folder into one small file, look inside before you open it, and unpack it in the right place.',
    blocks: [
      {
        type: 'analogy',
        title: 'Think of it like this: moving day',
        text: `- The suitcase, tar: puts many files into one file and remembers names, folders and permissions. Alone it makes nothing smaller.
- The vacuum bag, gzip: presses the air out. Together they make .tar.gz (also written .tgz).
- The window, t: look inside before you open.
- Unpack, x: takes everything out, right where you stand, or in another room with -C.
- The parcel for friends, zip: almost every computer can open it.`,
      },
      {
        type: 'code',
        title: 'Three letters: c creates, t tells, x extracts',
        text: `tar -czf site.tar.gz site/          # pack: first the suitcase, then the things
tar -tzf site.tar.gz | head         # look inside, unpack nothing
tar -xzf site.tar.gz                # unpack here
mkdir -p www && tar -xzf site.tar.gz -C www    # unpack in another folder

# z = gzip    f = file, and the name comes directly after it
tar -czf site.tar.gz --exclude=node_modules site/`,
      },
      {
        type: 'code',
        title: 'The vacuum bag for one file',
        text: `gzip app.log          # app.log is replaced by app.log.gz
gzip -k app.log       # keep both
gunzip app.log.gz     # bring it back
zcat app.log.gz | head    # read it without unpacking

# Text gets much smaller. Photos, videos and .zip files almost do not:
# they are already squeezed.`,
      },
      {
        type: 'code',
        title: 'The parcel for friends',
        text: `sudo apt install zip unzip
zip -r site.zip site/       # -r = with everything inside
unzip -l site.zip           # look inside
unzip site.zip -d www       # unpack in another folder`,
      },
      {
        type: 'code',
        title: 'Moving day: a website to a new server',
        text: `tar -czf site.tar.gz --exclude=node_modules site/
scp site.tar.gz web:                  # lesson 17
ssh web
tar -tzf site.tar.gz | head           # look first
mkdir -p www
tar -xzf site.tar.gz -C www

# In the night backup from lesson 18, instead of cp -r:
# tar -czf "backups/site-$(date +%F).tar.gz" site

# Is the suitcase complete?
tar -tzf site.tar.gz > /dev/null && echo ok`,
      },
      {
        type: 'tip',
        title: 'Recall drill',
        text: `The one sentence to keep: c creates, t tells, x extracts; and look through the window before you unpack.

On a blank page write the five things: pack (tar -czf), look (tar -tzf), unpack (tar -xzf), vacuum bag (gzip), parcel (zip -r). Then pack one of your own folders, look inside with t, and unpack it in a new empty folder. You may also meet .tar.xz: it is smaller but slower, and tar -xf opens it too.`,
      },
    ],
    mistakes: [
      'Swapping the names: tar -czf notes.txt site/ writes the archive over notes.txt. The suitcase always comes first.',
      'Unpacking without looking. Some archives have no folder inside and drop all files where you stand. Use t first, then unpack in an empty folder.',
      'Unpacking an old archive over new work. Files with the same name are replaced without a question.',
      'gzip app.log removes the original. Use gzip -k to keep it.',
      'zip without -r packs only an empty folder.',
      'Never testing. Run tar -tzf file.tar.gz > /dev/null && echo ok, and keep a copy on another computer.',
    ],
    watch: [['Lesson 19 - Pack the Suitcase', 'Linux Lesson 19 · about 6 minutes', 'Linux']],
    challenges: [],
  },
  {
    slug: 'lx-systemd',
    track: 'linux',
    order: 20,
    level: 'Advanced',
    title: 'Services: programs that never stop',
    goal: 'Turn your program into a service that starts at every boot, stands up again after a crash, and keeps a logbook.',
    blocks: [
      {
        type: 'analogy',
        title: 'Think of it like this: the lighthouse',
        text: `- The lamp is your program, for example a website. It should never be dark.
- The keeper is systemd: on most Linux computers the very first program (number 1). It starts and watches the others.
- The instruction card is a small file, site.service: who, how and when.
- The switch: start, stop and restart. That is only for now.
- Every morning again: enable. The lamp goes on at every boot.
- Light it again after a crash: Restart=on-failure.
- The logbook: journalctl. Everything your program says, and everything the keeper does.`,
      },
      {
        type: 'code',
        title: 'The instruction card: /etc/systemd/system/site.service',
        text: `[Unit]
Description=My website
After=network.target

[Service]
User=sam
WorkingDirectory=/home/sam/site
ExecStart=/usr/bin/node server.js
Restart=on-failure
RestartSec=2

[Install]
WantedBy=multi-user.target

# Find the full path of your program with: which node
# Check the card for mistakes with:
# systemd-analyze verify /etc/systemd/system/site.service`,
      },
      {
        type: 'code',
        title: 'The switch, and every boot',
        text: `sudo systemctl daemon-reload        # after every change on a card
sudo systemctl start site           # on, only for now
sudo systemctl stop site            # off
sudo systemctl restart site         # off and on, for example after new code
sudo systemctl enable site          # on at every boot, but not now
sudo systemctl enable --now site    # both: now and at every boot
sudo systemctl disable site         # no longer at boot

systemctl status site               # running? number? last words?
systemctl list-units --type=service --state=running`,
      },
      {
        type: 'code',
        title: 'The logbook',
        text: `sudo journalctl -u site             # only this service
sudo journalctl -u site -n 20       # the last 20 lines
sudo journalctl -u site -f          # live, leave with Ctrl + C
systemctl show site -p NRestarts    # how often did it fall?`,
      },
      {
        type: 'code',
        title: 'The lamp is dark: look, read, fix, reload',
        text: `systemctl status site               # 1. look
sudo journalctl -u site -n 5        # 2. read
#    Unable to locate executable '/usr/bin/node'
which node                          # 3. fix: write this path on the card
sudo nano /etc/systemd/system/site.service
sudo systemctl daemon-reload        # 4. reload and restart
sudo systemctl restart site

# "failed" and it does not want to start, although you fixed it?
# After 5 starts in 10 seconds the keeper takes a break. Wait, or:
sudo systemctl reset-failed site`,
      },
      {
        type: 'tip',
        title: 'Recall drill',
        text: `The one sentence to keep: start is for now, enable is for every boot.

On a blank page write the five things: card (site.service), switch (start / stop), every boot (enable), after a crash (Restart=on-failure), logbook (journalctl -u). Then test your own service: look up its number with systemctl status, kill it with sudo kill -9 and the number, wait two seconds, and look again.

A normal kill (without -9) counts as a polite stop, so on-failure does not start it again. Keep passwords off the card, because everybody on the server can read it: put them in a file like .env that only the right user can read, and add EnvironmentFile=/home/sam/site/.env under [Service].`,
      },
    ],
    mistakes: [
      'Only start and no enable. Everything works until the next reboot.',
      'Changing the card without sudo systemctl daemon-reload. The keeper still uses the old one.',
      'No User= on the card. Then the program runs as root, and a break-in reaches the whole server.',
      'A wrong path in ExecStart. The status shows 203/EXEC. Use which to find the right one.',
      'Restarting without reading. Restart= can hide a program that crashes every hour: check NRestarts and journalctl.',
    ],
    watch: [['Lesson 20 - Programs That Never Stop', 'Linux Lesson 20 · about 7 minutes', 'Linux']],
    challenges: [],
  },
  {
    slug: 'lx-logs',
    track: 'linux',
    order: 21,
    level: 'Advanced',
    title: 'Logs: open the black box',
    goal: 'Find out what happened on a server last night: choose the right time, find the red line, and read the line before it.',
    blocks: [
      {
        type: 'analogy',
        title: 'Think of it like this: the black box of an airplane',
        text: `- The black box is the journal. It records the whole server, every second. (A real black box is bright orange, so that people can find it.)
- One flight is one boot: from switching on to switching off.
- A piece of the night: --since and --until.
- The alarm light: every line has a level. 6 is information, 4 is a warning, 3 is an error.
- The paper notebooks: files in /var/log, for programs that write their own logs.
- The cleaner: logrotate. Full notebooks go on the shelf, then into the vacuum bag, and the oldest one is thrown away.`,
      },
      {
        type: 'code',
        title: 'Four small questions',
        text: `# 1. Which flight?
journalctl --list-boots
sudo journalctl -b              # this flight
sudo journalctl -b -1 -e        # the last flight, last page

# 2. Which time? (check the clock of the server first: date)
sudo journalctl -u site --since 03:00 --until 03:20
sudo journalctl --since '1 hour ago'

# 3. Which alarm?
sudo journalctl -p warning      # warnings and everything worse

# 4. Which word?
sudo journalctl -u site | grep -i error
sudo journalctl -u site | grep -B 3 -i oom    # and 3 lines before it`,
      },
      {
        type: 'code',
        title: 'A real crash: the time, the red line, the line before',
        text: `sudo journalctl -u site --since 03:00 --until 03:20

03:12:04 node[141]: Nightly report: loading all 2,000,000 orders into memory
03:12:04 systemd[1]: site.service: Failed with result 'oom-kill'.
03:12:06 systemd[1]: Started site.service - My website.

# The red line:       oom-kill = out of memory
# The line before it: the report loaded everything at once
# The fix:            load 1,000 orders at a time`,
      },
      {
        type: 'code',
        title: 'The paper notebooks and the cleaner',
        text: `ls /var/log
sudo tail -f /var/log/nginx/access.log     # visitors, live
sudo less /var/log/nginx/error.log
less /var/log/apt/history.log              # what was installed, and when

journalctl --disk-usage
sudo journalctl --vacuum-time=2weeks       # keep only two weeks

# Your own log files: /etc/logrotate.d/site
/home/sam/site/logs/*.log {
    weekly
    rotate 4
    compress
    missingok
    notifempty
    copytruncate
    su sam sam
}
# Try it without changing anything:
sudo logrotate -d /etc/logrotate.d/site`,
      },
      {
        type: 'tip',
        title: 'Recall drill',
        text: `The one sentence to keep: first the time, then the red line, then the line before.

On a blank page write the five things: last flight (-b -1), piece of the night (--since), alarm (-p warning), paper notebooks (/var/log), cleaner (logrotate). Then run sudo journalctl -b -p warning on a Linux computer and explain one line: when, where, who, what.

Only one flight in the list, and -b -1 finds nothing? Then the box may live only in memory and forget everything when the power goes off. Create the folder with sudo mkdir -p /var/log/journal and run sudo systemctl restart systemd-journald, then sudo journalctl --flush.`,
      },
    ],
    mistakes: [
      'Reading only the last line. It says that something fell; the lines before say why.',
      'Looking only for -p err. What your own program prints usually has level 6 (information), even the word Error. Use -p warning and grep.',
      'Printing passwords or tokens into a log. Logs are copied and read by many people.',
      'Deleting a log with rm while the program still writes into it. The space does not come back. Let logrotate do it.',
      'Forgetting the time zone. Many servers use UTC: run date first.',
    ],
    watch: [['Lesson 21 - The Black Box', 'Linux Lesson 21 · about 7 minutes', 'Linux']],
    challenges: [],
  },
  {
    slug: 'lx-security',
    track: 'linux',
    order: 22,
    level: 'Advanced',
    title: 'Security: build the castle wall',
    goal: 'Make a new server safe in ten minutes: close the doors you do not need, allow only keys, and install repairs.',
    blocks: [
      {
        type: 'analogy',
        title: 'Think of it like this: a castle',
        text: `- Every open port is a door. Count them first.
- 0.0.0.0 in front of a port is a door to the street. 127.0.0.1 is a door inside the castle.
- The wall is ufw, the firewall: what you do not allow is closed.
- The lock on the ssh door: only keys, no passwords, and nobody comes in as root.
- The guard dog is fail2ban: five wrong tries in ten minutes, and the address stays outside for ten minutes.
- The repairs are updates. Lists of known holes are public, so close them quickly.`,
      },
      {
        type: 'code',
        title: 'Doors and wall (the order matters)',
        text: `sudo ss -tlnp                   # which doors are open, and who is behind them?

sudo apt install ufw            # if it is missing
sudo ufw allow OpenSSH          # 1. your own door, always first
sudo ufw allow 80,443/tcp       # 2. the website
sudo ufw enable                 # 3. now the wall
sudo ufw status numbered
sudo ufw delete 2               # remove rule number 2

# A database belongs inside. In /etc/mongod.conf:
#   net:
#     bindIp: 127.0.0.1`,
      },
      {
        type: 'code',
        title: 'The lock on the ssh door',
        text: `# First make sure that your key works (lesson 17):  ssh sam@server
sudo nano /etc/ssh/sshd_config.d/10-castle.conf

PasswordAuthentication no
KbdInteractiveAuthentication no
PermitRootLogin no

sudo sshd -t                          # any typing errors?
sudo systemctl restart ssh            # the service is called sshd on Fedora and RHEL
sudo sshd -T | grep -i passwordauth   # what is really active?

# Keep this window open and test the login in a second window.
# The first rule wins: a file 99-castle.conf comes after 50-cloud-init.conf, too late.`,
      },
      {
        type: 'code',
        title: 'Guard dog and repairs',
        text: `sudo apt install fail2ban
sudo fail2ban-client status sshd

sudo apt update && sudo apt upgrade
sudo apt install unattended-upgrades
sudo dpkg-reconfigure -plow unattended-upgrades
ls /var/run/reboot-required     # is it there? then plan a reboot`,
      },
      {
        type: 'code',
        title: 'Look from outside, and only at your own server',
        text: `# On your laptop:
nc -zv -w 3 server 443      # open: the website
nc -zv -w 3 server 27017    # should time out: the database

# Docker goes around ufw. Compare:
docker run -p 27017:27017 mongo              # open for the whole network
docker run -p 127.0.0.1:27017:27017 mongo    # only for this server`,
      },
      {
        type: 'tip',
        title: 'Recall drill',
        text: `The one sentence to keep: few doors, strong keys, quick repairs.

On a blank page write the five things: doors (ss -tlnp), wall (ufw), lock (only keys), guard dog (fail2ban), repairs (apt upgrade). Then run sudo ss -tlnp on your own Linux computer and explain every door: who is behind it, and does it need the street?

Many cloud companies also give you a second firewall in front of the server, for example a security group. Use both. If you lock yourself out, look for the emergency console on the website of your cloud company.`,
      },
    ],
    mistakes: [
      'Running ufw enable before ufw allow OpenSSH. Your next login stops at the wall.',
      'Turning off passwords before you tested your key. Keep one window open and test in a second one.',
      'Trusting ufw with Docker ports. Docker opens them past ufw: write 127.0.0.1 in front of the port.',
      'A database that listens on 0.0.0.0, perhaps even without a password.',
      'Naming your ssh file 99-something.conf. The first rule wins, so use 10-.',
      'Thinking that nobody knows your small server. Machines try every address.',
    ],
    watch: [['Lesson 22 - The Castle Wall', 'Linux Lesson 22 · about 7 minutes', 'Linux']],
    challenges: [],
  },
  {
    slug: 'lx-performance',
    track: 'linux',
    order: 23,
    level: 'Advanced',
    title: 'Performance: the server doctor',
    goal: 'Find out why a server is slow: check the temperature, the heart, the lungs and the stomach, then change one thing and measure again.',
    blocks: [
      {
        type: 'analogy',
        title: 'Think of it like this: a good doctor',
        text: `- Temperature, uptime: the load is the number of jobs that work or wait right now. Compare it with your processors (nproc). They are the doctors.
- Heart, top: who is hungry? 100 % means one whole processor only for this program.
- Lungs, free -h: look at available, not at free. Linux uses empty memory to remember files and gives it back.
- Stomach, vmstat: wa means the processor waits for the disk.
- Medicine, nice: makes a program polite. But the best medicine goes to the cause.`,
      },
      {
        type: 'code',
        title: 'The check, always in the same order',
        text: `uptime                      # load: last 1, 5 and 15 minutes
nproc                       # how many processors?
top                         # M = by memory, P = by CPU, q = close
ps aux --sort=-%cpu | head  # the same as a short list
free -h                     # available counts
vmstat 1 5                  # wa above 20 for a long time? the disk is the problem
df -h                       # is a disk full?
sudo journalctl -p warning --since '1 hour ago'   # lesson 21

# Nicer to look at:   sudo apt install htop
# Who uses the disk:  sudo apt install iotop && sudo iotop -o`,
      },
      {
        type: 'code',
        title: 'Polite programs',
        text: `nice -n 19 ./report.sh          # start a program politely
sudo renice -n 19 -p 812        # make a running program polite

# Measured, 2 processors and one small task:
# alone                    2.6 s
# with 6 night jobs        7.9 s
# with 6 polite jobs       2.6 s`,
      },
      {
        type: 'code',
        title: 'The slow shop (measured with PostgreSQL)',
        text: `# 40 visitors at once, 1,500,000 orders, 2 processors
# 1. fever?     load average: 22.83, 8.45, 3.70
# 2. who?       top: postgres, postgres, postgres ...
# 3. why?       no index: every question reads all orders
# 4. medicine:
CREATE INDEX ON orders (email);

# before: 943 ms for one answer
# after:    0.6 ms, on the same server

# The same idea in MongoDB:
# db.orders.createIndex({ email: 1 })`,
      },
      {
        type: 'tip',
        title: 'Recall drill',
        text: `The one sentence to keep: measure, one medicine, measure again.

On a blank page write the five things: temperature (uptime), heart (top), lungs (free -h), stomach (vmstat), medicine (nice, or better the cause). Then run uptime and nproc on your computer. Is the load higher than the number of processors for a long time? Then jobs are waiting.

The load on Linux also counts jobs that wait for the disk. So a high load with a calm processor points to the stomach: look at wa.`,
      },
    ],
    mistakes: [
      'Buying a bigger server before you measured. You pay more, and the cause is still there.',
      'Panic because free is small. Look at available.',
      'Changing five things at once. Nobody knows what helped, or what made it worse.',
      'Only rebooting. The fever comes back tomorrow, and the traces are gone. Look first.',
      'Reading the load without the number of processors. A load of 4 is a lot for 2 processors and nothing for 8.',
    ],
    watch: [['Lesson 23 - The Server Doctor', 'Linux Lesson 23 · about 7 minutes', 'Linux']],
    challenges: [],
  },
  {
    slug: 'lx-containers',
    track: 'linux',
    order: 24,
    level: 'Advanced',
    title: 'Containers: the whole program in one box',
    goal: 'Pack a program into an image, run it as a container, open the right port, and keep the data in a volume.',
    blocks: [
      {
        type: 'analogy',
        title: 'Think of it like this: a container harbor',
        text: `- Packing list, Dockerfile: says what goes into the box.
- Packed box, docker build: the image. It never changes.
- Ship at sea, docker run: the container, a running box. One image, many containers.
- Hatch, -p: connects a door of the server with a door of the box.
- Warehouse on land, -v: a volume. The box can go, the data stays.

A container is not a second computer. It is a normal Linux program behind walls and uses the kernel of the server. That is why it starts so fast.`,
      },
      {
        type: 'code',
        title: 'Dockerfile for a Node app',
        text: `FROM node:24-slim
WORKDIR /app
# first the package list, then install
COPY package*.json ./
RUN npm ci --omit=dev
# your code last, it changes most often
COPY . .
# a folder for the volume that the user node may write to
RUN mkdir /data && chown node /data
# not root
USER node
EXPOSE 3000
CMD ["node", "server.js"]

# Comments need their own line in a Dockerfile.

# .dockerignore (these files stay out of the box):
# node_modules
# .env
# .git`,
      },
      {
        type: 'code',
        title: 'Build, run, look inside',
        text: `docker build -t shop:1 .
docker run -d --name shop -p 127.0.0.1:8080:3000 -v orders:/data --env-file .env shop:1

docker ps                    # which boxes run?
docker logs -f shop          # what do they say?
docker exec -it shop sh      # go inside

# new version: new image, new box
docker build -t shop:2 .
docker rm -f shop            # only the box; the volume orders stays
docker run -d --name shop -p 127.0.0.1:8080:3000 -v orders:/data --env-file .env shop:2`,
      },
      {
        type: 'code',
        title: 'More than one box: compose.yaml',
        text: `services:
  shop:
    image: shop:2
    restart: unless-stopped
    ports: ["127.0.0.1:8080:3000"]
    env_file: .env
    depends_on: [db]
  db:                        # the shop reaches it as db:5432
    image: postgres:17
    restart: unless-stopped
    env_file: .env           # POSTGRES_PASSWORD=...
    volumes: ["dbdata:/var/lib/postgresql/data"]
volumes:
  dbdata:

# docker compose up -d       start everything
# docker compose logs -f     read all logs
# docker compose down        remove the boxes, keep the volumes
# docker compose down -v     removes the volumes too: the data is gone!`,
      },
      {
        type: 'tip',
        title: 'Recall drill',
        text: `The one sentence to keep: boxes come and go, the data stays on land.

On a blank page write the five things: packing list (Dockerfile), pack (docker build), send (docker run), hatch (-p, left is the server, right is the box), warehouse (-v). Then answer: why does docker restart not show your new code? Because the code is inside the image, and an image never changes.

A volume is not a backup. If the disk breaks, the volume is gone too. Copy it to another place (lesson 19).`,
      },
    ],
    mistakes: [
      'Data only inside the container. After docker rm it is gone. Use a volume.',
      'Passwords in the Dockerfile or in the image. Everybody with the image can read them. Use --env-file and .dockerignore.',
      'Only docker restart after a code change. You need docker build and a new container.',
      'Writing -p 8080:3000 when only nginx needs it. Docker goes past ufw. Write 127.0.0.1 in front.',
      'Always the tag latest. Nobody knows which version runs, and you cannot go back.',
    ],
    watch: [['Lesson 24 - The Container Harbor', 'Linux Lesson 24 · about 7 minutes', 'Linux']],
    challenges: [],
  },
];
