Task 6 – Conceptual Understanding & Documentation 

1. What is Node.js, and why was it introduced?
Node.js is a tool that runs JavaScript outside the browser, created in 2009 so servers could handle many connections without waiting on each one. It’s a runtime environment for JS.

2. How is Node.js different from JavaScript?
JavaScript is the language, while Node.js is the environment that runs it.

3. What is the V8 JavaScript engine?
V8 is Google's engine that turns JavaScript into machine code, and both Chrome and Node.js use it.

4. What is the difference between browser JavaScript and Node.js?
Browser JavaScript works with web pages (window, document), while Node.js works with files, networks and the operating system (process, fs).

5. What is npm, and why do we use it?
npm is Node's package manager, used to install, share and manage ready-made code.

6. What is the difference between package.json and package-lock.json?
package.json lists what your project needs and the allowed versions, while package-lock.json records the exact versions installed so that everyone across the project uses the same version.

7. What is node_modules?
It is the folder where npm puts installed packages, and we should not commit it to Git.

8. What is the difference between dependencies and devDependencies?
dependencies are needed to run the app (npm install express), while devDependencies are needed only while building or testing it (npm install -D nodemon).

9. What is the difference between synchronous and asynchronous file operations?
Synchronous operations make the program wait until the file is done, while asynchronous ones let it continue and report back later.

10. What is EventEmitter, and how does it work?
It lets you attach listeners to a named event with on() and run them with emit().

11. What is the purpose of the Path and OS modules?
path safely handles file paths, while os gives information about 

12. How does an HTTP server work in Node.js?
It listens on a port, receives each request, runs your function and sends back a response.

13. What is the difference between npm install and npm ci?
npm install adds or updates packages and may change the lock file, while npm ci deletes node_modules and installs exactly what the lock file says.

14. How do V8, libuv and the event loop work together?
V8 runs your JavaScript, libuv handles slow work like files and networks, and the event loop runs the callbacks when that work is ready and V8 is free.

15. Blocking vs non-blocking code: why can Node.js handle many requests on one thread?
Blocking code stops everything until it finishes, while non-blocking code hands waiting tasks to the system or libuv, so the single JavaScript thread can serve other requests.

16. What are chmod, chown and chgrp, and what do 644 and 755 mean?
chmod changes permissions, chown changes the owner and chgrp changes the group; with read=4, write=2 and execute=1, 644 means the owner reads and writes while others only read, and 755 means the owner does everything while others read and execute.

