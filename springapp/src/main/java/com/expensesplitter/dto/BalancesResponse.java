package com.expensesplitter.dto;

import java.util.List;

public class BalancesResponse {
    private List<BalanceDto> balances;
    
    public BalancesResponse(List<BalanceDto> balances) { 
        this.balances = balances; 
    }
    
    public List<BalanceDto> getBalances() { return balances; }
    public void setBalances(List<BalanceDto> balances) { this.balances = balances; }
}
