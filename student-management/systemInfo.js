
const os = require("os");

function displaySystemInfo() {
    console.log("\n===== SYSTEM INFORMATION =====");

    console.log("Operating System:", os.platform());
    console.log("Architecture:", os.arch());
    console.log("Hostname:", os.hostname());

    console.log(
        "Total Memory:",
        (os.totalmem() / (1024 ** 3)).toFixed(2),
        "GB"
    );

    console.log(
        "Available Memory:",
        (os.freemem() / (1024 ** 3)).toFixed(2),
        "GB"
    );

    console.log("CPU Cores:", os.cpus().length);
}

module.exports = displaySystemInfo;
