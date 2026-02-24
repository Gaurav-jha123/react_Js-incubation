type ButtonVariant = "primary" | "secondary";
type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = {
  label?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
};

function Button(props: ButtonProps) {
  const { label = "Primary", variant = "primary", size = "md" } = props;
  return (
    <button className={`btn btn-${variant} btn-${size}`} onClick={() => {}}>
      {label}
    </button>
  );
}

const Story = () => {
  return (
    <div>
      <div>
        <h1>Variants</h1>
        <Button label="Primary" variant="primary" />
        <Button variant="secondary" />
      </div>

      <div>
        <h2>Buttons of various sizes</h2>
        <Button size="sm" />
        <Button size="md" />
        <Button size="lg" />
      </div>

    <div>
    <h3>Default Button</h3>
      <Button />

    </div>
    </div>
  );
};


export const Typography = () =>{
    return (
        <>
        <h1>Heading 1</h1>
        <h2>Heading 2</h2>
        <h3>Heading 3</h3>
        <span>Hi there this a  paragraph </span>
        
        </>
    )
}

export default Story;

