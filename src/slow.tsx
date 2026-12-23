import type { ComponentProps } from 'react'
import { cva } from '../styled-system/css'
import { styled } from '../styled-system/jsx'

const recipe = cva({ base: { display: 'flex' }, variants: { on: { true: { display: 'block' } } } })
const Base = styled('button', recipe)
const Plain = (props: ComponentProps<typeof Base>) => <Base {...props} />

export const Wrapped = styled(Plain, recipe)
