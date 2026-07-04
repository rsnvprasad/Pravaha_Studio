export default function Footer() {
  return (
    <footer className="border-t border-[#ded7ca] bg-[#f8f5ef]">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-6 py-12 text-center">

        <h3 className="text-xl font-semibold text-[#1f2933]">
          Pravaha Studio
        </h3>

        <p className="mt-3 text-[#315b72] font-medium">
          Learn Deeply. Build Purposefully. Share Openly.
        </p>

        <p className="mt-6 max-w-xl text-sm leading-7 text-[#52616b]">
          A lifelong journey of engineering, artificial intelligence,
          endurance sports, education, agriculture, and continuous learning.
        </p>

        <div className="mt-8 flex gap-6 text-sm">
          <a
            href="https://www.linkedin.com/in/rsnvprasad/"
            target="_blank"
            className="text-[#52616b] hover:text-[#315b72]"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/rsnvprasad"
            target="_blank"
            className="text-[#52616b] hover:text-[#315b72]"
          >
            GitHub
          </a>

          <a
            href="https://huggingface.co/rsnvprasad"
            target="_blank"
            className="text-[#52616b] hover:text-[#315b72]"
          >
            Hugging Face
          </a>
        </div>

        <p className="mt-8 text-xs tracking-wide text-[#7b8790]">
          © {new Date().getFullYear()} Sri Naga Vara Prasad Reddi · Pravaha Studio
        </p>

      </div>
    </footer>
  );
}