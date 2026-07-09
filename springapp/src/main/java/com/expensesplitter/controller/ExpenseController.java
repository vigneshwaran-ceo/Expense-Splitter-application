package com.expensesplitter.controller;

import com.expensesplitter.dto.BalancesResponse;
import com.expensesplitter.model.Expense;
import com.expensesplitter.service.ExpenseService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/groups/{groupId}")
@CrossOrigin(origins = "*")
public class ExpenseController {

    private final ExpenseService expenseService;

    public ExpenseController(ExpenseService expenseService) {
        this.expenseService = expenseService;
    }

    @PostMapping("/expenses")
    public ResponseEntity<Expense> addExpense(@PathVariable Long groupId, @RequestBody Expense expense) {
        return ResponseEntity.ok(expenseService.addExpense(groupId, expense));
    }

    @GetMapping("/expenses")
    public ResponseEntity<List<Expense>> getExpenses(@PathVariable Long groupId) {
        return ResponseEntity.ok(expenseService.getExpensesByGroupId(groupId));
    }

    @GetMapping("/balances")
    public ResponseEntity<BalancesResponse> getBalances(@PathVariable Long groupId) {
        return ResponseEntity.ok(expenseService.calculateBalances(groupId));
    }
}
