import { cn } from "@/lib/utils"
export default function Button({type="button", onClick, className, children, ...props}){
    return (
        <button 
            className={cn(className, "custom-btn")}
            type={type}
            onClick={onClick}
            {...props}
        >
            {children}
        </button>
    )
}