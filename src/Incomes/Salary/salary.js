function getSalaryIncomeTotal(transactions){
    const res = transactions
                .filter(t => t.type === "income" && t.category==="Freelance")
    if(res.length===0){
        return 0
    } 
    
    const total = res.reduce(
    (sum, transaction) => sum + transaction.amount,
    0
  );

  return total;
}

export  {getSalaryIncomeTotal};