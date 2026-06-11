'use client'
import React, { forwardRef } from 'react'
import { cn } from '@/lib/utils'

export function FormField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label className="block text-[11px] font-semibold text-slate-500 uppercase tracking-wider">{label}</label>
      {children}
    </div>
  )
}

export const FormInput = forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input ref={ref} className={cn(
      'w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-[13px] text-slate-900 placeholder:text-slate-300 outline-none transition-all focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100',
      className
    )} {...props} />
  )
)
FormInput.displayName = 'FormInput'

export const FormTextarea = forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea ref={ref} className={cn(
      'w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-[13px] text-slate-900 placeholder:text-slate-300 outline-none transition-all focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 resize-y min-h-[68px] leading-relaxed',
      className
    )} {...props} />
  )
)
FormTextarea.displayName = 'FormTextarea'

export const FormSelect = forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(
  ({ className, ...props }, ref) => (
    <select ref={ref} className={cn(
      'w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-[13px] text-slate-900 outline-none transition-all focus:border-indigo-400',
      className
    )} {...props} />
  )
)
FormSelect.displayName = 'FormSelect'

export function FormHint({ children }: { children: React.ReactNode }) {
  return <p className="text-[11px] text-slate-400 leading-relaxed">{children}</p>
}

export function FormSep() {
  return <div className="border-t border-slate-100 my-1" />
}

export function FormSection({ children }: { children: React.ReactNode }) {
  return <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider pb-1.5 border-b border-slate-100 mb-3">{children}</p>
}
