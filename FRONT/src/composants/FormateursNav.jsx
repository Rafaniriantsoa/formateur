import React, { useState } from 'react'
import { Menu, MoonStar, Sun, User } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

const FormateursNav = () => {
    const [menu, setMenu] = useState(false)
    const location = useLocation()

    const menuItems = [
        { path: "/", label: "Tableau de bord" },
        { path: "/etudiants", label: "Étudiants" },
        { path: "/creations", label: "Créations" },
        { path: "/parametres", label: "Paramètres" },
        { path: "/deconnexion", label: "Déconnexion" },
    ]

    const isActiveLink = (path) => location.pathname === path

    return (
        <>
            <header className='w-full fixed top-0 left-0 h-16 bg-white/95 backdrop-blur-sm border-b border-gray-100 z-50 shadow-sm'>
                <div className='h-full px-6 flex justify-between items-center'>
                    {/* Partie gauche - Logo et bouton menu */}
                    <div className='flex items-center gap-4'>
                        <button
                            onClick={() => setMenu(!menu)}
                            className='p-2.5 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 cursor-pointer hover:shadow-md transition-all duration-200 hover:scale-105'
                        >
                            <Menu className='w-5 h-5 text-blue-600' />
                        </button>
                        <div className='flex flex-col'>
                            <span className='font-bold text-md md:text-lg bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent'>
                                ESPACE FORMATEUR
                            </span>
                            <span className='text-xs text-gray-500'>Plateforme d'enseignement</span>
                        </div>
                    </div>

                    {/* Partie droite - Actions utilisateur */}
                    <div className='flex items-center gap-3'>
                        {/* Bouton Dark/Light mode */}
                        <button
                            onClick={() => document.documentElement.classList.toggle("dark")}
                            className='p-2.5 rounded-xl bg-gray-50 hover:bg-gray-100 border border-gray-200 cursor-pointer transition-all duration-200 hover:shadow-sm'
                        >
                            <MoonStar className='w-5 h-5 text-gray-600 block dark:hidden' />
                            <Sun className='w-5 h-5 text-orange-500 hidden dark:block' />
                        </button>

                        {/* Avatar utilisateur */}
                        <Link to="/profil" className='flex items-center gap-3 p-2 rounded-xl hover:bg-gray-50 transition-all duration-200 group'>
                            <div className='relative'>
                                <div className='w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-semibold text-sm shadow-md'>
                                    F
                                </div>
                                <div className='absolute -bottom-1 -right-1 w-3 h-3 bg-green-400 border-2 border-white rounded-full'></div>
                            </div>
                            <div className='hidden sm:block text-left'>
                                <p className='text-sm font-medium text-gray-900 group-hover:text-blue-600'>Formateur</p>
                                <p className='text-xs text-gray-500'>En ligne</p>
                            </div>
                        </Link>
                    </div>
                </div>
            </header>

            {/* Navigation latérale */}
            <nav className={`transform ${menu ? "translate-x-0" : "translate-x-[-100%]"} 
             transition-all duration-300 h-[100vh] w-80 fixed top-0 left-0 bg-gradient-to-b from-white to-blue-50/30 border-r border-gray-100 shadow-xl z-40`}
            >
                {/* En-tête du menu */}
                <div className='pt-20 px-6 pb-6 border-b border-gray-100'>
                    <div className='flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm border border-gray-200'>
                        <div className='w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-md'>
                            F
                        </div>
                        <div className='flex-1'>
                            <h3 className='font-semibold text-gray-900'>Formateur Principal</h3>
                            <p className='text-sm text-gray-500'>formateur@exemple.com</p>
                        </div>
                    </div>
                </div>

                {/* Menu de navigation */}
                <div className='p-6'>
                    <div className='space-y-2'>
                        {menuItems.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                onClick={() => setMenu(false)}
                                className={`flex items-center gap-3 w-full p-4 rounded-2xl transition-all duration-200 group ${isActiveLink(item.path)
                                    ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg shadow-blue-500/25 transform scale-105"
                                    : "text-gray-700 hover:bg-white hover:shadow-md hover:border hover:border-gray-200"
                                    }`}
                            >
                                <div className={`p-2 rounded-lg transition-all duration-200 ${isActiveLink(item.path)
                                    ? "bg-white/20"
                                    : "bg-blue-50 group-hover:bg-blue-100"
                                    }`}>
                                    {/* Icônes optionnelles - à adapter selon vos besoins */}
                                    <span className={`text-sm font-semibold ${isActiveLink(item.path) ? "text-white" : "text-blue-600"
                                        }`}>
                                        {item.label.charAt(0)}
                                    </span>
                                </div>
                                <span className={`font-medium ${isActiveLink(item.path) ? "text-white" : "group-hover:text-blue-600"
                                    }`}>
                                    {item.label}
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </nav>

            {/* Overlay pour mobile */}
            {menu && (
                <div
                    className="fixed inset-0 bg-black/20 backdrop-blur-sm z-30 lg:hidden"
                    onClick={() => setMenu(false)}
                />
            )}
        </>
    )
}

export default FormateursNav