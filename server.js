import chalk from "chalk";

var artistNames = [
    "Space Travelers",
    "Gravy Sauce",
    "Gravy Sauce on Tap",
    "Sheriff Octopus",
]

const randomColors = [
    chalk.red,
    chalk.green,
    chalk.yellow,
    chalk.blue,
    chalk.magenta,
    chalk.cyan, 
]

for (var i = 0; i < artistNames.length; i++) {
    const randomColor = randomColors[Math.floor(Math.random() * randomColors.length)];
    
    console.log(
        randomColor(artistNames[i])
    );
}