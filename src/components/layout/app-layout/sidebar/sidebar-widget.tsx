// Nimbus: replaces the template's upsell card with project credits (TailAdmin is MIT-licensed).
export default function SidebarWidget() {
  return (
    <div className="mx-auto rounded-2xl bg-gradient-to-br from-brand-50 to-gray-50 px-4 py-5 text-center dark:from-brand-500/10 dark:to-white/3">
      <h3 className="mb-1 font-semibold text-gray-900 dark:text-white">Nimbus Admin</h3>
      <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
        Customised by Utkarsh Singh. Built on the open-source{" "}
        <a className="text-brand-600 underline dark:text-brand-400" href="https://github.com/TailAdmin/free-react-tailwind-admin-dashboard" target="_blank" rel="noopener">TailAdmin</a> template (MIT).
      </p>
      <a href="https://utkarshcodes.dev" target="_blank" rel="noopener" className="flex items-center justify-center rounded-lg bg-brand-500 p-3 text-sm font-medium text-white hover:bg-brand-600">
        Visit utkarshcodes.dev
      </a>
    </div>
  );
}
