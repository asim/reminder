import unittest
from import_tafsir import PlainText


def plain(html):
    parser = PlainText()
    parser.feed(html)
    return '\n\n'.join(p.strip() for p in ''.join(parser.parts).splitlines() if p.strip())


class TafsirFormatting(unittest.TestCase):
    def test_verse_markers(self):
        self.assertEqual(plain('<p>End <span>(42)</span>Laugh <span>(43)</span>Life <span class="gray">(Resurrection)</span><span>(47)</span></p>'),
                         'End (42)\n\nLaugh (43)\n\nLife (Resurrection) (47)')

    def test_inline_text_and_citations(self):
        self.assertEqual(plain('<p><span class="gray">(His words.)</span> meaning <b>life</b> (67:2).</p>'), '(His words.) meaning life (67:2).')
        self.assertEqual(plain('<p><span>one</span><span>word</span><script>bad</script></p>'), 'oneword')

if __name__ == '__main__':
    unittest.main()
