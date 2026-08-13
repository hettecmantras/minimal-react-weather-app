export default function StatusMessage({children,error=false}){return <p className={`status-message${error?' error':''}`} role={error?'alert':'status'}>{children}</p>}
