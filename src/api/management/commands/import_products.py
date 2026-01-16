import json
from django.core.management.base import BaseCommand
from api.models import Product, Tag  # Adjust import path based on your structure

class Command(BaseCommand):
    help = 'Import products from a JSON file'

    def add_arguments(self, parser):
        parser.add_argument('json_file', type=str)

    def handle(self, *args, **kwargs):
        json_file = kwargs['json_file']
        
        with open(json_file) as f:
            data = json.load(f)

        for item in data:
            # Ensure tags are created first
            tag_objects = []
            for tag_id in item.get('tags', []):
                tag, created = Tag.objects.get_or_create(id=tag_id)
                tag_objects.append(tag)

            # Create or update the product
            product, created = Product.objects.update_or_create(
                id=item['id'],
                defaults={
                    'title': item['title'],
                    'author': item['author'],
                    'price': item['price'],
                    'summary': item['summary'],
                    'featured': item['featured'],
                    'inv': item['inv'],
                    'digital': item['digital'],
                    'image': item['image'] if 'image' in item else None,  # Use image field
                }
            )
            product.tags.set(tag_objects)  # Associate tags

        self.stdout.write(self.style.SUCCESS('Products imported successfully!'))

