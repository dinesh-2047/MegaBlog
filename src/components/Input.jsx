import React, {useId} from 'react'

const Input = React.forwardRef(function Input({
    label, 
    type= "text", 
    className = "", 
    ...props 
}, ref){

    const id = useId();
    return (
        <div className='w-full'>
             {label && (
                <label className='inline-block mb-1 pl-1 text-sm font-medium text-[var(--muted)]' htmlFor={id}>
                    {label}
                </label>
             )}

                            <input
                                type={type}
                                className={`w-full rounded-2xl border border-[color:var(--border)] bg-[var(--surface)] px-4 py-3 text-[var(--text)] outline-none transition focus:border-[color:var(--accent)] focus:ring-2 focus:ring-[color:var(--ring)] ${className}`}

                ref={ref}
                {...props}
                id={id}


              />
        </div>
    )
})

export default Input