function getFreelanceIncomeTotal(transactions){
    const res = transactions
                .filter(t => t.type === "income" && t.category==="Salary")
    if(res.length===0){
        return 0
    } 
    
    const total = res.reduce(
    (sum, transaction) => sum + transaction.amount,
    0
  );

  return total;
}

export  {getFreelanceIncomeTotal};