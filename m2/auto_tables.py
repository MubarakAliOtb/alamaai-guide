# جداول تحويل ألوان الصفحة الأساسية (النموذج القديم) إلى التصميم البسيط، يستعملها auto.py وdark.py.
import re
INK = '#15161C'
# نموذج 2 البسيط: نيلي للنصوص والأسطح الداكنة، وبنفسجي للإجراء الرئيسي، ونعناعي للتمييز، ودرجاتها الفاتحة للأسطح
FILL = {  # خلفيات وحدود وتعبئة
 '#0D1B3D': INK, '#0A1530': INK, '#16264D': INK, '#1E3A8A': INK, '#16306F': INK, '#1B3A86': INK, '#1B2D5C': INK, '#13111A': INK, '#1D1A2B': INK, '#22345F': '#2D303B',
 '#334A7A': '#565A6B', '#4A5878': '#565A6B',
 '#2563EB': '#1E33D8', '#1D4ED8': '#1729B0',
 '#14B8A6': '#FFB627', '#0B7C70': '#1E33D8', '#0F766E': '#1E33D8', '#5EEAD4': '#FFCB66', '#5FD3C5': '#FFCB66',
 '#FF7A1A': '#FFB627', '#B54E00': '#1E33D8', '#C2410C': '#1E33D8', '#FFB26B': '#F7E4BC', '#FFB37A': '#F7E4BC', '#FFB466': '#F7E4BC', '#F2B84B': '#FFCB66', '#E9C46A': '#FFCB66',
 '#EEF4FF': '#EEEAE0', '#F1F5FF': '#EEEAE0', '#DCE7FF': '#E4E4ED', '#B9CDFB': '#CCCFEF', '#8DB0F7': '#9DB0FF', '#A9BCE6': '#B4BBF2', '#B9C8EA': '#D9D5CC', '#C9D6F2': '#D9D5CC', '#C9D6F5': '#D9D5CC', '#9DB0DA': '#A9ABB5',
 '#E7F8F5': '#F6EEDF', '#C6EFE9': '#F6EBD3', '#FFF3E8': '#F6EEDF', '#FFE1C7': '#F6EBD3',
 '#B9C9E8': '#C4C0B6', '#D5E0F2': '#D9D5CC', '#AEBBD6': '#C4C0B6', '#8E9BB5': '#8A8D99', '#9AA6BF': '#8A8D99', '#8DA0C8': '#8A8D99', '#6B80AD': '#5F6373', '#C9D3E6': '#D9D5CC',
}
TEXT = {  # لون النص: درجات تقرأ على الفاتح، والفاتحة منها للنص فوق النيلي
 '#0D1B3D': INK, '#0A1530': INK, '#16264D': INK, '#1E3A8A': INK, '#1D1A2B': INK, '#22345F': INK, '#16306F': INK,
 '#334A7A': '#565A6B', '#4A5878': '#565A6B', '#6B80AD': '#5F6373',
 '#2563EB': '#1E33D8', '#1D4ED8': '#1729B0',
 '#14B8A6': '#1E33D8', '#0B7C70': '#1E33D8', '#0F766E': '#1E33D8',
 '#FF7A1A': '#1E33D8', '#B54E00': '#1E33D8', '#C2410C': '#1E33D8',
 '#FFB26B': '#FFCB66', '#FFB37A': '#FFCB66', '#FFB466': '#FFCB66', '#5FD3C5': '#FFCB66', '#5EEAD4': '#FFCB66', '#8DB0F7': '#B4BBF2', '#B9CDFB': '#CCCFEF',
 '#DCE7FF': '#ECEAEC', '#EEF4FF': '#ECEAEC', '#C9D6F2': '#C4C0B6', '#AEBBD6': '#C4C0B6', '#B9C9E8': '#C4C0B6',
}
MID = {'#FFB627', '#FFCB66', '#F7E4BC', '#9DB0FF', '#B4BBF2', '#CCCFEF', '#E4E4ED', '#F6EBD3'}  # ألوان النص فوقها نيلي
COLPROPS = {'background', 'background-color', 'background-image', 'border', 'border-color', 'border-top', 'border-bottom', 'border-left', 'border-right',
            'border-inline-start', 'border-inline-end', 'border-block-start', 'border-block-end', 'border-top-color', 'border-bottom-color', 'border-inline-start-color',
            'outline', 'outline-color', 'fill', 'stroke', 'caret-color', 'accent-color', 'text-decoration-color', 'column-rule', 'box-shadow', 'text-shadow', 'color', '--door', '--c', '--k', '--bg', '--fg', '--accent', '--tone', '--col'}
HEX = re.compile(r'#[0-9A-Fa-f]{6}\b')
GRAD = re.compile(r'(?:repeating-)?(?:linear|radial|conic)-gradient\((?:[^()]|\([^()]*\))*\)')

def norm(h): return h.upper()
def mapval(prop, val):
    table = TEXT if prop == 'color' else FILL
    changed = False
    if prop in ('background', 'background-image') and GRAD.search(val):
        def flat(m):
            hs = HEX.findall(m.group(0))
            if not hs: return m.group(0)
            c = FILL.get(norm(hs[0]), hs[0])
            return f'linear-gradient({c},{c})'
        nv = GRAD.sub(flat, val)
        if nv != val: val, changed = nv, True
    def sub(m):
        nonlocal changed
        h = norm(m.group(0)); n = table.get(h)
        if n and n.upper() != h: changed = True; return n
        return m.group(0)
    val = HEX.sub(sub, val)
    if prop in ('box-shadow',) and 'rgba(13,27,61' in val.replace(' ', ''):
        val = re.sub(r'rgba\(\s*13\s*,\s*27\s*,\s*61\s*,\s*([0-9.]+)\s*\)', lambda m: f'rgba(21,22,28,{m.group(1)})', val); changed = True
    return val, changed

