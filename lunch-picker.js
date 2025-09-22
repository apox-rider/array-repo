let lunches=[];
function addLunchToEnd(lunches, string){
  lunches.push(string);
  console.log(`${string} added to the end of the lunch menu.`)
  return lunches
}

function addLunchToStart(lunches, string){
  lunches.unshift(string)
  console.log(`${lunches[0]} added to the start of the lunch menu.`)
  return lunches
}

function  removeLastLunch(lunches){
  if(lunches.length>0){
    const lastLunch=lunches[lunches.length - 1]
  lunches.pop();
  console.log(`${lastLunch} removed from the end of the lunch menu.`);
  }else {
    console.log("No lunches to remove.");
  }
  return lunches
}

function  removeFirstLunch(lunches){
  if(lunches.length>0){
    let firstLunch=lunches[0];
  lunches.shift();
  console.log(`${firstLunch} removed from the start of the lunch menu.`);
  }else {
    console.log("No lunches to remove.");
  }
  return lunches
}

function getRandomLunch(lunches){
  if (lunches.length>0){
  let randomElement=lunches[Math.floor(Math.random()*lunches.length)]
  console.log(`Randomly selected lunch: ${randomElement}`);}else {
    console.log( `No lunches available.`);
  }
}

function showLunchMenu(lunches){
  if(lunches.length>0){
    return `Menu items: ${lunches}`;
  }else {
    console.log(`The menu is empty.`);
  }
}



console.log(addLunchToEnd(lunches, "Tarcos"));
console.log(addLunchToEnd(["Pizza", "Tarcos"], "Burger"));
console.log(addLunchToStart(lunches, "Sushi"));
console.log(addLunchToStart(["Burger", "Sushi"], "Pizza"));
console.log(removeLastLunch(["Stew", "Soup", "Toast"]));
console.log(removeLastLunch(["Sushi", "Pizza","Noodles"]));
console.log(removeFirstLunch(["Salad", "Eggs", "Cheese"]));
console.log(showLunchMenu(["Greens", "Corns", "Beans"]));
console.log(showLunchMenu(["Pizza", "Burger", "Fries", "Salad"]));