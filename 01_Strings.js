let company = "Testleaf";
let reverse=""
function rev(){
for (i=company.length-1;i>=0;i--){
    reverse+=company[i]; 
}
console.log(reverse);
}
rev();

