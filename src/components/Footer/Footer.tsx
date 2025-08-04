export default function Footer() {
    const year = new Date().getFullYear()

    return (
        <footer className="w-full bordet border-gray-200 mt-10 py-4 text-center text-sm text-gray-500">
            © {year} Jesús Raúl Jiménez Pérez. All rights reserved.
        </footer>
    )
}
