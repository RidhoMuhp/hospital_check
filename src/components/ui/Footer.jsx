export default function Footer() {
    return (
      <footer className="bg-white shadow-inner mt-8">
        <div className="container mx-auto px-4 py-6 text-center text-gray-600">
          &copy; {new Date().getFullYear()} Paperless Hospital. All rights reserved.
        </div>
      </footer>
    );
}