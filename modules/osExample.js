
const os = require("os");

// Operating system information
console.log("Platform:", os.platform());
console.log("Architecture:", os.arch());
console.log("Hostname:", os.hostname());

// Memory information (converted into GB)
console.log(
    "Total Memory:",
    (os.totalmem() / (1024 ** 3)).toFixed(2) + " GB"
);

console.log(
    "Free Memory:",
    (os.freemem() / (1024 ** 3)).toFixed(2) + " GB"
);

// Number of CPU cores
console.log("CPU Cores:", os.cpus().length);
