package com.expensesplitter.service;

import com.expensesplitter.dto.BalanceDto;
import com.expensesplitter.dto.BalancesResponse;
import com.expensesplitter.model.Expense;
import com.expensesplitter.model.ExpenseGroup;
import com.expensesplitter.repository.ExpenseRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class ExpenseService {

    private final ExpenseRepository expenseRepository;
    private final GroupService groupService;

    public ExpenseService(ExpenseRepository expenseRepository, GroupService groupService) {
        this.expenseRepository = expenseRepository;
        this.groupService = groupService;
    }

    public Expense addExpense(Long groupId, Expense expense) {
        if (expense.getAmount() == null || expense.getAmount() <= 0) {
            throw new RuntimeException("Expense amount must be positive");
        }
        
        ExpenseGroup group = groupService.getGroupById(groupId);
        if (!group.getMembers().contains(expense.getPayer())) {
            throw new RuntimeException("Payer must be a member of the group");
        }
        
        expense.setGroup(group);
        return expenseRepository.save(expense);
    }
    
    public List<Expense> getExpensesByGroupId(Long groupId) {
        return expenseRepository.findByGroupGroupId(groupId);
    }

    public BalancesResponse calculateBalances(Long groupId) {
        ExpenseGroup group = groupService.getGroupById(groupId);
        List<Expense> expenses = expenseRepository.findByGroupGroupId(groupId);
        
        Map<String, Double> balances = new HashMap<>();
        for (String member : group.getMembers()) {
            balances.put(member, 0.0);
        }
        
        for (Expense exp : expenses) {
            double amount = exp.getAmount();
            String payer = exp.getPayer();
            
            // Adjust balance for the payer
            if (balances.containsKey(payer)) {
                balances.put(payer, balances.get(payer) + amount);
            }
            
            // Split expense equally among all members
            int numMembers = group.getMembers().size();
            if (numMembers > 0) {
                double share = amount / numMembers;
                for (String member : group.getMembers()) {
                    balances.put(member, balances.get(member) - share);
                }
            }
        }
        
        List<BalanceDto> balanceList = new ArrayList<>();
        for (String member : group.getMembers()) {
            balanceList.add(new BalanceDto(member, balances.get(member)));
        }
        
        return new BalancesResponse(balanceList);
    }
}
