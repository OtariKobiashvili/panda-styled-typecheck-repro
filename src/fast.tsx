import { cva } from '../styled-system/css'
import { styled } from '../styled-system/jsx'

const recipe = cva({ base: { display: 'flex' }, variants: { on: { true: { display: 'block' } } } })
const Base = styled('button', recipe)

export const Wrapped = styled(Base, recipe)
