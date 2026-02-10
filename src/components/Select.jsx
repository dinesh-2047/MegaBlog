import React, {useId} from 'react'

function Select({
    options, 
    label, 
    className, 
    ...props 
}, ref) {
    const id = useId()

  return (
    <div className='w-full'>
        {label && (
          <label htmlFor={id} className='inline-block mb-1 pl-1 text-sm font-medium text-[var(--muted)]'>
            {label}
          </label>
        )}
        <select 
         {...props}
          id={id}
         ref={ref}
         className={`w-full rounded-2xl border border-[color:var(--border)] bg-[var(--surface)] px-4 py-3 text-[var(--text)] outline-none transition focus:border-[color:var(--accent)] focus:ring-2 focus:ring-[color:var(--ring)] ${className}`}
        >

       {options?.map((option) => {
          return  <option key={option} value={option}>
            {option}
           </option>
       })}

        </select>
    </div>
  )
}

export default React.forwardRef(Select)