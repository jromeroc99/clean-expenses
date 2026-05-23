import { Color } from "../value-objects/color.js"

export interface CategoryProps {
    idCategory: number
    idUser: number
    name: string
    description?: string
    color: Color
    icon: string
    isInversion: boolean // Indicates if the category is an investment
    isTransfer: boolean // Indicates if the category is a transfer between accounts
    createdAt: Date
    updatedAt: Date
}

export class Category {
    idCategory: number
    idUser: number
    name: string
    description?: string
    color: Color
    icon: string
    isInversion: boolean
    isTransfer: boolean
    createdAt: Date
    updatedAt: Date

    constructor(props: CategoryProps) {

        this.idCategory = props.idCategory
        this.idUser = props.idUser
        this.name = props.name
        this.description = props.description
        this.color = props.color
        this.icon = props.icon
        this.createdAt = props.createdAt
        this.updatedAt = props.updatedAt
        this.isInversion = props.isInversion
        this.isTransfer = props.isTransfer
    }

}