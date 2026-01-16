from django.urls import include, path;
from django.contrib import admin;
from django.urls import path;
from django.conf.urls.static import static;
from django.conf import settings;



# Wire up our API using automatic URL routing.
# Additionally, we include login URLs for the browsable API.


urlpatterns = [

    path('admin/', admin.site.urls),
    path('api/', include('api.urls'))

]


#urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
#urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
