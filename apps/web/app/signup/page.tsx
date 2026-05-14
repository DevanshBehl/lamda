"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Activity, ArrowLeft } from "lucide-react";

export default function SignUpPage() {
  return (
    <div className="w-full lg:grid lg:min-h-screen lg:grid-cols-2 bg-black">
      <div className="flex items-center justify-center py-12 relative">
        <div className="absolute top-8 left-8">
          <Link href="/" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="h-4 w-4" />
            Back
          </Link>
        </div>
        <div className="mx-auto grid w-[350px] gap-6">
          <div className="grid gap-2 text-center">
            <Link href="/" className="mx-auto flex items-center gap-2 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600">
                <Activity className="h-6 w-6 text-white" />
              </div>
            </Link>
            <h1 className="text-3xl font-bold text-white">Create an account</h1>
            <p className="text-balance text-muted-foreground">
              Enter your information to get started with Lamda Analytics
            </p>
          </div>
          <div className="grid gap-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="first-name" className="text-white">First name</Label>
                <Input id="first-name" placeholder="Max" className="bg-[#18181b] border-[#27272a] text-white placeholder:text-[#52525b] focus-visible:ring-zinc-500" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="last-name" className="text-white">Last name</Label>
                <Input id="last-name" placeholder="Robinson" className="bg-[#18181b] border-[#27272a] text-white placeholder:text-[#52525b] focus-visible:ring-zinc-500" required />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email" className="text-white">Email</Label>
              <Input id="email" type="email" placeholder="m@example.com" className="bg-[#18181b] border-[#27272a] text-white placeholder:text-[#52525b] focus-visible:ring-zinc-500" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password" className="text-white">Password</Label>
              <Input id="password" type="password" className="bg-[#18181b] border-[#27272a] text-white placeholder:text-[#52525b] focus-visible:ring-zinc-500" required />
            </div>
            <Link href="/dashboard">
              <Button type="submit" className="w-full bg-white text-black hover:bg-zinc-200 font-semibold">
                Create Account
              </Button>
            </Link>
          </div>
          <div className="mt-4 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login" className="underline text-white hover:text-indigo-400 transition-colors">
              Sign in
            </Link>
          </div>
        </div>
      </div>
      <div className="hidden bg-zinc-900 lg:block relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:3rem_3rem]" />
        <div className="hero-orb hero-orb-2" />
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <div className="max-w-md text-center p-8 glass rounded-2xl">
            <h2 className="text-2xl font-bold mb-4 text-green-400">Start Predicting Risk Today</h2>
            <ul className="text-left space-y-4 text-muted-foreground mb-6">
              {["Access to 7 Specialized AI Agents", "Real-time TGN Risk Analysis", "Global Route Optimization", "30-Minute Data Updates"].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-green-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
