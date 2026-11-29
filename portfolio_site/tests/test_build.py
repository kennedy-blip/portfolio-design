import json
import subprocess
import sys
import tempfile
import unittest
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = []
        self.assets = []
        self.text = []
        self.links = []
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if attrs.get('id'):
            self.ids.append(attrs['id'])
        if tag == 'script' and attrs.get('src'):
            self.assets.append(attrs['src'])
        if tag == 'link' and attrs.get('href'):
            self.assets.append(attrs['href'])
        if tag == 'a':
            self.links.append(attrs.get('href'))
    def handle_data(self, data):
        self.text.append(data)

class BuildTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.tmp = tempfile.TemporaryDirectory()
        cls.output = Path(cls.tmp.name)
        subprocess.run([sys.executable, str(ROOT / 'build.py'), '--output', str(cls.output)], check=True)
        cls.html = (cls.output / 'index.html').read_text()
        cls.page = Page()
        cls.page.feed(cls.html)

    @classmethod
    def tearDownClass(cls):
        cls.tmp.cleanup()

    def test_sections_and_navigation(self):
        data = json.loads((ROOT / 'data/site.json').read_text())
        self.assertEqual(len(self.page.ids), len(set(self.page.ids)))
        for item in data['navigation']:
            self.assertIn(item['id'], self.page.ids)
            self.assertIn('#' + item['id'], self.page.links)

    def test_existing_public_content(self):
        text = ' '.join(self.page.text)
        for value in ['Alex Chen', 'About Me', 'Skills & Technologies', 'Featured Projects',
                      'E-Commerce Platform', 'Task Management App', 'AI Content Generator',
                      'Finance Dashboard', 'Social Media App', 'Learning Management System',
                      'Get In Touch', 'hello@example.com', '5+', '50+', '30+', '15+']:
            self.assertIn(value, text)
        self.assertIn('Demo only', text)
        self.assertNotIn('src/main.tsx', self.html)
        self.assertNotIn('react-dom', self.html)

    def test_assets_exist(self):
        self.assertEqual(set(self.page.assets), {'/assets/styles.css', '/assets/app.js'})
        for url in self.page.assets:
            self.assertTrue((self.output / url.lstrip('/')).is_file(), url)

if __name__ == '__main__':
    unittest.main()
