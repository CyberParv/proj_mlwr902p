"use client";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import GradientButton from "@/components/GradientButton";

interface Props {
  title: string;
  subtitle: string;
}

export default function ContactForm({ title, subtitle }: Props) {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setStatus("error");
      return;
    }
    setLoading(true);
    setStatus("idle");
    setTimeout(() => {
      setLoading(false);
      setStatus("success");
      setForm({ name: "", email: "", company: "", message: "" });
    }, 1200);
  };

  return (
    <section className="mx-auto max-w-4xl px-4 md:px-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white">{title}</h2>
        <p className="mt-3 text-sm text-white/60">{subtitle}</p>
      </div>
      <form
        onSubmit={handleSubmit}
        className="mt-10 rounded-3xl border border-white/10 bg-black/60 p-8 shadow-2xl"
      >
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <Label className="text-white/70">Name</Label>
            <Input
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
              placeholder="Jordan Miles"
              className="border-white/10 bg-black/40 text-white focus-visible:ring-blue-500"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-white/70">Work Email</Label>
            <Input
              value={form.email}
              onChange={(e) => handleChange("email", e.target.value)}
              placeholder="jordan@company.com"
              type="email"
              className="border-white/10 bg-black/40 text-white focus-visible:ring-blue-500"
            />
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label className="text-white/70">Company</Label>
            <Input
              value={form.company}
              onChange={(e) => handleChange("company", e.target.value)}
              placeholder="InsightFlow Labs"
              className="border-white/10 bg-black/40 text-white focus-visible:ring-blue-500"
            />
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label className="text-white/70">Message</Label>
            <Textarea
              value={form.message}
              onChange={(e) => handleChange("message", e.target.value)}
              placeholder="Tell us about your analytics challenges."
              className="border-white/10 bg-black/40 text-white focus-visible:ring-blue-500"
            />
          </div>
        </div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <GradientButton type="submit" disabled={loading}>
            {loading ? "Sending..." : "Send message"}
          </GradientButton>
          {status === "success" && (
            <p className="text-sm text-emerald-400">
              Thanks! We will get back to you within 24 hours.
            </p>
          )}
          {status === "error" && (
            <p className="text-sm text-red-400">
              Please fill in name, email, and message fields.
            </p>
          )}
        </div>
      </form>
    </section>
  );
}
