package com.expensesplitter.dto;

public class BalanceDto {
    private String member;
    private double balance;
    
    public BalanceDto(String member, double balance) { 
        this.member = member; 
        this.balance = balance; 
    }
    
    public String getMember() { return member; }
    public void setMember(String member) { this.member = member; }
    
    public double getBalance() { return balance; }
    public void setBalance(double balance) { this.balance = balance; }
}
