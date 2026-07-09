package com.expensesplitter.controller;

import com.expensesplitter.dto.MemberRequest;
import com.expensesplitter.model.ExpenseGroup;
import com.expensesplitter.service.GroupService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/groups")
@CrossOrigin(origins = "*")
public class GroupController {

    private final GroupService groupService;

    public GroupController(GroupService groupService) {
        this.groupService = groupService;
    }

    @PostMapping
    public ResponseEntity<ExpenseGroup> createGroup(@RequestBody ExpenseGroup group) {
        return ResponseEntity.ok(groupService.createGroup(group));
    }

    @PostMapping("/{groupId}/members")
    public ResponseEntity<ExpenseGroup> addMember(@PathVariable Long groupId, @RequestBody MemberRequest request) {
        return ResponseEntity.ok(groupService.addMember(groupId, request.getMemberName()));
    }
    
    @GetMapping
    public ResponseEntity<List<ExpenseGroup>> getAllGroups() {
        return ResponseEntity.ok(groupService.getAllGroups());
    }
    
    @GetMapping("/{groupId}")
    public ResponseEntity<ExpenseGroup> getGroupById(@PathVariable Long groupId) {
        return ResponseEntity.ok(groupService.getGroupById(groupId));
    }
}
