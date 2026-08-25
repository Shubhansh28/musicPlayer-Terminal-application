const { spawn } = require("child_process")
const fs = require("fs")
const path = "./songs"
const songs = fs.readdirSync(path).filter(el => el.endsWith(".mp3"))

let childProcess;
let selected = 1;

const showSongs = () => {
    for (let i = 0; i < songs.length; i++) {
        if (selected === i + 1) {
            console.log(`->${i + 1}: ${songs[i].split(".")[0]}`)
            process.stdout.write(`\x1b[0m`)
        } else {
            console.log(`  ${i + 1}: ${songs[i].split(".")[0]}`)
        }
    }
}

console.log(`🎧Welcome To The Song App🎧`)
showSongs()
console.log(`Select A Song From The List To Play`)

process.stdin.setEncoding('utf-8')
process.stdin.setRawMode(true)

process.stdin.on("data",(res)=>{
    const ui = res.trim().toString()

    if (res[2] === 'A'){
        if(selected === 1) return;
        selected--;
        process.stdout.write(`\x1b[${songs.length}A`)
        showSongs();
        return
    }

    if (res[2] === 'B'){
        if(selected === songs.length) return;
        selected++;
        process.stdout.write(`\x1b[${songs.length}A`)
        showSongs();
        return
    }

    if (ui=="q" || ui=="exit"){
        if (childProcess){
            childProcess.kill()
        }
        process.stdin.setRawMode(false);
        process.exit(0);
        return
    }
    else if (ui=="p"){
        pause()
        return
    }
    else if (ui=="r"){
        resume()
        return
    }

    player(ui)
})

const player = (ui) => {
    console.log(`Selected Song: ${songs[ui-1]}`)
    if (childProcess){
        childProcess.kill()
    }
    childProcess = spawn('afplay',[`./songs/${songs[ui-1]}`])
    childProcess.on("close", () => {
    console.log(`finished playing ${songs[ui-1]} `);
  });
}
const pause = () => {
    if (childProcess){
        childProcess.kill("SIGSTOP")
        console.log("songs pauses")
    }
}
const resume = () => {
    if (childProcess){
        childProcess.kill("SIGCONT")
        console.log("songs resumes")
    }
}