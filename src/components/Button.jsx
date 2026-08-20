import './Button.css';

function Button({
  children,
  variant = 'primary',
  size = 'medium',
  type = 'button',
  disabled = false,
  loading = false,
  fullWidth = false,
  startIcon,
  endIcon,
  onClick,
}) {

    const className=['button',`button--${variant}`,`button--${size}`,fullWidth ? 'button--full-width' : '',]. filter(Boolean).join(' ');
   console.log(className)
    const isDisabled= disabled || loading

    const handleClick= (event)=>{
        console.log("first",event.target)
        if(isDisabled){
            return;
        }
       // onClick?.(event)
    }

  return (
    <button
    type={type}
    className={className}
    disabled={isDisabled}
    onClick={handleClick}
    >
      {loading && <span className="button__spinner" />}

      {startIcon && !loading && (
        <span className="button__icon">{startIcon}</span>
      )}

     <span className="button__content">{children}</span>

        {endIcon && !loading && (
        <span className="button__icon">{endIcon}</span>
      )}
    </button>
  )
}

export default Button
