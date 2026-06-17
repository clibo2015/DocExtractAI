import re

class DocumentParser:
    def __init__(self):
        self.date_patterns = [
            r'\d{1,2}[/-]\d{1,2}[/-]\d{2,4}',
            r'(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]* \d{1,2},? \d{4}'
        ]
        self.amount_pattern = r'\$?\s?\d+(?:[.,]\d{3})*[.,]\d{2}'

    def clean_amount(self, am_str):
        # Remove currency symbols and spaces
        am_str = re.sub(r'[^\d.,]', '', am_str)
        if not am_str: return None
        
        # If both , and . are present
        if ',' in am_str and '.' in am_str:
            if am_str.rfind(',') > am_str.rfind('.'):
                am_str = am_str.replace('.', '').replace(',', '.')
            else:
                am_str = am_str.replace(',', '')
        elif ',' in am_str:
            if re.search(r',\d{2}$', am_str):
                am_str = am_str.replace(',', '.')
            else:
                am_str = am_str.replace(',', '')
        
        try:
            return float(am_str)
        except:
            return None

    def parse(self, lines):
        """
        Parses lines to extract fields.
        lines: list of list of ocr_items
        """
        result = {
            'vendor': None,
            'invoice_number': None,
            'date': None,
            'total_amount': None,
            'tax_amount': None,
            'line_items': []
        }

        full_text_lines = [" ".join([item['text'] for item in line]) for line in lines]
        
        # 1. Vendor - heuristic: first non-empty line that isn't just numbers or symbols
        # Skip lines that are likely document titles or common headers
        skip_keywords = ['invoice', 'receipt', 'purchase order', 'bill', 'statement', 'inv#', 'date', 'amount', 'total', 'from', 'to']
        for text in full_text_lines:
            clean_text = text.strip()
            if not clean_text or re.match(r'^[0-9\W]+$', clean_text):
                continue
            
            low_text = clean_text.lower()
            
            # If the line is JUST a keyword, skip it
            if any(kw == low_text for kw in skip_keywords):
                continue
            
            # Remove keywords from beginning and end
            changed = True
            while changed:
                changed = False
                for kw in skip_keywords:
                    # Strip from end
                    if low_text.endswith(kw):
                        clean_text = clean_text[:-(len(kw))].strip(', ')
                        low_text = clean_text.lower()
                        changed = True
                    # Strip from beginning
                    if low_text.startswith(kw):
                        clean_text = clean_text[len(kw):].strip(', ')
                        low_text = clean_text.lower()
                        changed = True
            
            if clean_text:
                # Check if it's still mostly non-alphabetic
                if not re.search(r'[A-Za-z]', clean_text):
                    continue
                # Final check: if it's a very common document type word, skip
                if clean_text.lower() in ['invoice', 'receipt', 'total']:
                    continue
                result['vendor'] = clean_text.strip(', ')
                break

        # 2. Invoice Number
        inv_keywords = [r'invoice #', r'inv #', r'invoice no', r'invoice number', r'inv no', r'invoice id']
        for i, text in enumerate(full_text_lines):
            for kw in inv_keywords:
                if kw in text.lower():
                    escaped_kw = re.escape(kw)
                    # Try same line first
                    match = re.search(f'{escaped_kw}[:\\s]*([A-Z0-9-]+)', text, re.IGNORECASE)
                    if match and match.group(1).strip():
                        result['invoice_number'] = match.group(1).strip()
                        break
                    
                    # Try next line if same line has no value
                    if i + 1 < len(full_text_lines):
                        next_line = full_text_lines[i+1].strip()
                        # If next line is a single token or looks like an ID
                        if re.match(r'^[A-Z0-9-]+$', next_line):
                            result['invoice_number'] = next_line
                            break
            if result['invoice_number']: break

        # 3. Date
        for text in full_text_lines:
            for pattern in self.date_patterns:
                match = re.search(pattern, text, re.IGNORECASE)
                if match:
                    result['date'] = match.group(0)
                    break
            if result['date']: break

        # 4. Amounts (Total, Tax)
        total_keywords = ['total', 'amount due', 'grand total', 'net amount', 'total amount']
        tax_keywords = ['tax', 'vat', 'gst', 'sales tax']
        
        amounts = []
        for i, text in enumerate(full_text_lines):
            found_amounts = re.findall(self.amount_pattern, text)
            for am in found_amounts:
                val = self.clean_amount(am)
                if val is not None:
                    amounts.append({'val': val, 'line_idx': i, 'text': text})

        # Heuristic for tax first
        for am in amounts:
            line_text = am['text'].lower()
            if any(kw in line_text for kw in tax_keywords):
                result['tax_amount'] = am['val']
                break

        # Heuristic for total
        candidate_totals = []
        for am in amounts:
            line_text = am['text'].lower()
            if any(kw in line_text for kw in total_keywords):
                # Total should be >= tax
                if result['tax_amount'] is None or am['val'] >= result['tax_amount']:
                    candidate_totals.append(am['val'])
        
        if candidate_totals:
            result['total_amount'] = max(candidate_totals)
        elif amounts:
            # Fallback: largest amount
            possible_totals = [a['val'] for a in amounts]
            result['total_amount'] = max(possible_totals)
            
            # Final sanity check: if we have both total and tax, total >= tax
            if result['tax_amount'] is not None and result['total_amount'] < result['tax_amount']:
                result['total_amount'], result['tax_amount'] = result['tax_amount'], result['total_amount']

        # 5. Line Items (Heuristic)
        header_keywords = ['description', 'item', 'unit price', 'quantity', 'amount']
        header_idx = -1
        for i, text in enumerate(full_text_lines):
            if any(kw in text.lower() for kw in header_keywords):
                # Ensure it's not the total line itself
                if not any(kw in text.lower() for kw in total_keywords):
                    header_idx = i
                    break
        
        total_idx = len(full_text_lines)
        for i, text in enumerate(full_text_lines):
            if any(kw in text.lower() for kw in total_keywords):
                total_idx = i
                break
        
        if header_idx != -1 and header_idx < total_idx:
            for i in range(header_idx + 1, total_idx):
                text = full_text_lines[i]
                # Skip if it's a subtotal or tax line (already handled or will be)
                if any(kw in text.lower() for kw in tax_keywords + ['subtotal']):
                    continue
                    
                found_amounts = re.findall(self.amount_pattern, text)
                if found_amounts:
                    line_vals = [self.clean_amount(am) for am in found_amounts]
                    line_vals = [v for v in line_vals if v is not None]
                    if line_vals:
                        line_total = line_vals[-1]
                        desc_match = re.search(self.amount_pattern, text)
                        description = text[:desc_match.start()].strip(' .-:,')
                        if description and len(description) > 2:
                            result['line_items'].append({
                                'description': description,
                                'amount': line_total
                            })

        return result
