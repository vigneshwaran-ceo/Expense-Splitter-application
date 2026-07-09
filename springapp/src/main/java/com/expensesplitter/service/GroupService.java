package com.expensesplitter.service;

import com.expensesplitter.model.ExpenseGroup;
import com.expensesplitter.repository.ExpenseGroupRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class GroupService {

    private final ExpenseGroupRepository groupRepository;

    public GroupService(ExpenseGroupRepository groupRepository) {
        this.groupRepository = groupRepository;
    }

    public List<ExpenseGroup> getAllGroups() {
        return groupRepository.findAll();
    }

    public ExpenseGroup createGroup(ExpenseGroup group) {
        if (groupRepository.existsByGroupName(group.getGroupName())) {
            throw new RuntimeException("Group name already exists");
        }
        return groupRepository.save(group);
    }

    public ExpenseGroup getGroupById(Long groupId) {
        return groupRepository.findById(groupId)
                .orElseThrow(() -> new RuntimeException("Group not found"));
    }

    public ExpenseGroup addMember(Long groupId, String memberName) {
        ExpenseGroup group = getGroupById(groupId);
        if (!group.getMembers().contains(memberName)) {
            group.getMembers().add(memberName);
            return groupRepository.save(group);
        }
        return group;
    }
}
