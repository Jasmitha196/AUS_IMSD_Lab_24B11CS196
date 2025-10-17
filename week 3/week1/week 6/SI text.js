function findSI()
{
    let P=prompt("Enter Principle Amount")
    let T=prompt("Enter Time in Months")
    let R=prompt("Enter Rate of Interest")

    P=parseInt(P);
    T=parseInt(T);
    R=parseInt(R);

    let SI=(P*T*R)/100
    console.log("Simple Interest: "+SI)
}