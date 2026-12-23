function getPaymentMethodsStat(paymentMethodsData,transactions){
    let objectData=[];
    for(let i=0;i<paymentMethodsData.length;i++){
          
            const res = transactions
                .filter(t => t.paymentMethod===paymentMethodsData[i]);
            const total = res.reduce(
                (sum, transaction) => sum + transaction.amount,
                0
            ); 
            objectData.push({'label':paymentMethodsData[i],'value':total});
    }
    return objectData;
}
export {getPaymentMethodsStat}