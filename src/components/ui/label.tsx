import * as React from "react"; import { cn } from "@/lib/utils";
export const Label=React.forwardRef<HTMLLabelElement,React.LabelHTMLAttributes<HTMLLabelElement>>(({className,...p},r)=><label ref={r} className={cn("text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",className)} {...p}/>); Label.displayName="Label";
