interface carPageProps {
  payingFunction: () => void;
}

export function CarPage(props: carPageProps) {
  return (
    <>
      <button onClick={props.payingFunction}>payerAssurance</button>
    </>
  );
}
