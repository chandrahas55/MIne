export default function Hero() {
  return (
    <header className="bg-blue-900 text-white py-12 text-center">
      <h1 className="text-4xl font-bold">Chandrahas Chinnolla</h1>
      <p className="mt-2 text-lg">System Engineer @ Infosys</p>
      <p className="mt-1">Hyderabad, India</p>
      <div className="mt-4 space-x-4">
        <a href="mailto:chandrahasreddyc@gmail.com" className="underline">
          chandrahasreddyc@gmail.com
        </a>
        <span>|</span>
        <a href="tel:+919640002282" className="underline">
          +91 9640002282
        </a>
      </div>
    </header>
  );
}
