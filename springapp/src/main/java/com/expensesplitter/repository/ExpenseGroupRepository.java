package com.expensesplitter.repository;

import com.expensesplitter.model.ExpenseGroup;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface ExpenseGroupRepository extends JpaRepository<ExpenseGroup, Long> {
    Optional<ExpenseGroup> findByGroupName(String groupName);
    boolean existsByGroupName(String groupName);
}
