function convert(){
    let cel=Number(document.getElementById("temp").value);
    let far=(cel*(9/5))+32;
    let result=document.getElementById("result");
    result.innerHTML=far;
}