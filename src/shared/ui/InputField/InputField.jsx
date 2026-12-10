import styles from './InputField.module.css';

export function InputField({
  label,
  placeholder,
  value,
  onChange,
  type = 'text',
  disabled = false,
  error = '',
  name,
}) {
  return (
    <label className={styles.field}>
      {label && <span className={styles.label}>{label}</span>}
      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        aria-invalid={Boolean(error)}
        className={`${styles.input} ${error ? styles.inputError : ''}`}
      />
      {error && <span className={styles.errorText}>{error}</span>}
    </label>
  );
}