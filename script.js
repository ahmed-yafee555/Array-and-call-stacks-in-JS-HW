let mixed_array=["cat",22000,"cow",180000,true]
document.getElementById("array").textContent=mixed_array[2]; 
document.getElementById("array2").textContent=mixed_array[1];

let fav_foods=["Biriyani","Khicuri","Alu vorta","Chicken"];
document.getElementById("join").textContent=fav_foods.join(" ");
fav_foods.pop()
document.getElementById("pop1").textContent=fav_foods;
fav_foods.pop()
document.getElementById("pop2").textContent=fav_foods;

function add(a,b){
    return(a+b)
}

function average(x,y){
   return add(x,y)/2;
}


document.getElementById("finf").textContent=average(2,4);


let sports={
    name : "Football",
    type : "Outdoor",
    countries : ["Bangladesh","Brazil","Argentina","Portugal"],
    players : ["Hamza Choudhuri","Neymar JR","Lionel Messi","Cristiano Ronaldo"]
}
document.getElementById("HW1").textContent=sports.name;
document.getElementById("HW2").textContent=sports.countries[3];
document.getElementById("HW3").textContent=sports.players[3];

