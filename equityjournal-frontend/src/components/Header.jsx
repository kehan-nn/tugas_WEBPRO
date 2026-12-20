function Header({ judul, deskripsi, children }) {
  return (
    <header className="header">
      <div className="kontainer header-isi">
        <div>
          <h1 className="header-judul">{judul}</h1>
          <p className="header-deskripsi">{deskripsi}</p>
        </div>
        {children && <div className="header-aksi">{children}</div>}
      </div>
    </header>
  )
}

export default Header
