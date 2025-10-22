type Props = { message?: string };
export default function ErrorMessage({ message = 'Đã xảy ra lỗi. Vui lòng thử lại!' }: Props) {
  return <p style={{ color: 'crimson' }}>{message}</p>;
}
