// Gradient accent on the last word(s) of a heading. The text itself is untouched.
const Gradient = ({ children, dark = false, words = 1 }) => {
  const parts = String(children).split(' ')
  const n = Math.min(words, parts.length)
  const tail = parts.slice(-n).join(' ')
  const head = parts.slice(0, -n).join(' ')
  return (
    <>
      {head ? `${head} ` : null}
      <span className={dark ? 'text-gradient-light' : 'text-gradient'}>{tail}</span>
    </>
  )
}

export default Gradient
