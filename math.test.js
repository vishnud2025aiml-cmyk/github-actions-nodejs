const app=require("./math");

test("chcking the addition function",()=>{
    expect (app.addition(5,5)).toBe(10);
})

test("chcking the subraction function",()=>{
    expect (app.subraction(5,5)).toBe(0);
})

test("chcking the multiply function",()=>{
    expect (app.multiply(5,5)).toBe(25);
})

test("chcking the division function",()=>{
    expect (app.division(10,5)).toBe(2);
})