import Button from './components/Button';

function App() {
  const handleClick = () => {
    console.log('Button clicked');
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
        padding: '40px',
      }}
    >
      <Button onClick={handleClick}>
        Primary Button
      </Button>

      <Button variant="secondary">
        Secondary Button
      </Button>

      <Button variant="danger">
        Delete
      </Button>

      <Button variant="ghost">
        Ghost Button
      </Button>

      <Button size="small">
        Small
      </Button>

      <Button size="large">
        Large
      </Button>

      <Button disabled>
        Disabled
      </Button>

      <Button loading>
        Saving
      </Button>

      <Button fullWidth>
        Full Width
      </Button>
    </div>
  );
}

export default App;