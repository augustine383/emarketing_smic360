
"use client";

import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Trash2, UserPlus, Shield, UserCircle, Key } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { UserAccount, UserRole, getStoredUsers, saveUsers } from '@/lib/auth';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export function UserManagement() {
  const [users, setUsers] = useState<UserAccount[]>([]);
  const [newUsername, setNewUsername] = useState("");
  const [newPin, setNewPin] = useState("");
  const [newRole, setNewRole] = useState<UserRole>("Officer");
  const { toast } = useToast();

  useEffect(() => {
    setUsers(getStoredUsers());
  }, []);

  const handleAddUser = () => {
    if (!newUsername || newPin.length < 7) {
      toast({ title: "Validation Error", description: "Username required and PIN must be 7 digits.", variant: "destructive" });
      return;
    }
    if (users.some(u => u.username.toLowerCase() === newUsername.toLowerCase())) {
      toast({ title: "Duplicate User", description: "This username is already registered.", variant: "destructive" });
      return;
    }
    const newUser: UserAccount = { id: crypto.randomUUID(), username: newUsername, pin: newPin, role: newRole };
    const updated = [...users, newUser];
    setUsers(updated);
    saveUsers(updated);
    setNewUsername("");
    setNewPin("");
    toast({ title: "Account Created", description: `${newUsername} has been added as ${newRole}.` });
  };

  const handleDeleteUser = (id: string, name: string) => {
    if (name.toLowerCase() === 'admin') {
      toast({ title: "Action Restricted", description: "The root admin account cannot be removed.", variant: "destructive" });
      return;
    }
    const updated = users.filter(u => u.id !== id);
    setUsers(updated);
    saveUsers(updated);
    toast({ title: "Account Removed", description: `User ${name} has been removed from records.` });
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Card className="bg-[#161b22] border-2 border-slate-600/60 overflow-hidden">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg font-bold text-white">
            <UserPlus className="w-5 h-5 text-cyan-300" />
            Provision New Account
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div className="space-y-2">
              <Label className="text-xs font-semibold uppercase tracking-widest text-slate-200">Username</Label>
              <Input
                value={newUsername}
                onChange={(e) => setNewUsername(e.target.value)}
                placeholder="ID Name"
                className="bg-[#0d1117] border border-slate-500/80 text-white placeholder:text-slate-400 h-10 text-sm"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-semibold uppercase tracking-widest text-slate-200">7-Digit PIN</Label>
              <Input
                type="password"
                maxLength={7}
                value={newPin}
                onChange={(e) => {
                  const val = e.target.value.replace(/\D/g, '');
                  if (val.length <= 7) setNewPin(val);
                }}
                placeholder="·······"
                className="bg-[#0d1117] border border-slate-500/80 text-white placeholder:text-slate-400 h-10 text-sm tracking-[0.3em]"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-semibold uppercase tracking-widest text-slate-200">Role Clearance</Label>
              <Select value={newRole} onValueChange={(val: UserRole) => setNewRole(val)}>
                <SelectTrigger className="bg-[#0d1117] border border-slate-500/80 text-white placeholder:text-slate-400 h-10 text-sm">
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>
                <SelectContent className="bg-[#161b22] border border-slate-600/70">
                  <SelectItem value="Admin" className="text-sm">Admin</SelectItem>
                  <SelectItem value="Manager" className="text-sm">Manager</SelectItem>
                  <SelectItem value="Officer" className="text-sm">Officer</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button onClick={handleAddUser} className="bg-gradient-to-r from-cyan-400 to-emerald-400 text-black font-bold text-sm h-10 hover:from-cyan-300 hover:to-emerald-300 shadow-lg shadow-cyan-500/20">
              Create Account
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-[#161b22] border-2 border-slate-600/60 overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-slate-600/60 hover:bg-transparent">
                <TableHead className="text-xs font-semibold uppercase tracking-widest text-slate-200">Personnel</TableHead>
                <TableHead className="text-xs font-semibold uppercase tracking-widest text-slate-200">Role</TableHead>
                <TableHead className="text-xs font-semibold uppercase tracking-widest text-slate-200">Security PIN</TableHead>
                <TableHead className="text-xs font-semibold uppercase tracking-widest text-slate-200 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id} className="border-slate-700/50 hover:bg-white/[0.04] transition-colors">
                  <TableCell className="font-semibold text-white text-sm flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-cyan-400/15 border border-cyan-400/40 flex items-center justify-center">
                      <UserCircle className="w-5 h-5 text-cyan-300" />
                    </div>
                    {user.username}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Shield className={`w-4 h-4 ${user.role === 'Admin' ? 'text-amber-300' : user.role === 'Manager' ? 'text-cyan-300' : 'text-slate-300'}`} />
                      <span className="text-sm font-semibold uppercase tracking-wider text-slate-100">{user.role}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-slate-300 tracking-widest text-sm">
                    <div className="flex items-center gap-2">
                      <Key className="w-4 h-4 text-slate-400" />
                      •••••••
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    {user.username.toLowerCase() !== 'admin' && (
                      <Button
                        variant="ghost" size="icon"
                        onClick={() => handleDeleteUser(user.id, user.username)}
                        className="text-slate-300 hover:bg-red-400/15 hover:text-red-300 transition-colors h-9 w-9"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}
