type ErrorProps = {
  error: globalThis.Error;
};

export function Error({ error }: ErrorProps) {
  return (
    <div role="alert">
      <p>Hm, this isn't a shoebill! {error.message}</p>
    </div>
  );
}
