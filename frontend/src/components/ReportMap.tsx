import { Link } from 'react-router-dom';
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet';
import L from 'leaflet';
import { PetReport } from '@/types/report';
import { defaultIcon } from '@/lib/map';
import { useAppSelector } from '@/app/hooks';

interface Props {
  reports: PetReport[];
}

const placeholderImg = 'https://images.unsplash.com/photo-1507146426996-ef05306b995a?auto=format&fit=crop&w=800&q=60';

L.Marker.prototype.options.icon = defaultIcon;

export const ReportMap = ({ reports }: Props) => {
  const { isFormOpen } = useAppSelector((state) => state.ui);
  const markers = reports.filter(
    (report) =>
      report.lastSeenLat !== null &&
      report.lastSeenLat !== undefined &&
      report.lastSeenLng !== null &&
      report.lastSeenLng !== undefined,
  );

  const center = markers.length
    ? ([markers[0].lastSeenLat, markers[0].lastSeenLng] as [number, number])
    : ([13.7563, 100.5018] as [number, number]); // default Bangkok

  return (
    <div className="glass-panel p-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="section-label">Live map</p>
          <h2 className="text-xl font-semibold text-slate-900">แผนที่จุดพบล่าสุด</h2>
        </div>
      </div>
      <div className={`mt-4 h-[420px] overflow-hidden rounded-2xl ${isFormOpen ? 'pointer-events-none opacity-40 blur-[0.5px]' : ''}`}>
        <MapContainer center={center} zoom={12} scrollWheelZoom className="h-full w-full">
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          {markers.map((report) => (
            <Marker
              key={report.id}
              position={[report.lastSeenLat as number, report.lastSeenLng as number]}
              title={report.pet.name}
            >
              <Popup>
                <Link
                  to={`/reports/${report.id}`}
                  className="flex w-64 items-start gap-3 rounded-xl border border-white/80 bg-white p-3 shadow-sm transition hover:-translate-y-[1px] hover:shadow-md"
                >
                  <img
                    src={
                      report.pet.mainPhotoUrl ||
                      report.photos.find((photo) => photo.isMain)?.photoUrl ||
                      report.photos[0]?.photoUrl ||
                      placeholderImg
                    }
                    alt={report.pet.name}
                    className="h-16 w-16 rounded-lg object-cover shadow-sm"
                  />
                  <div className="space-y-1 leading-tight">
                    <p className="font-semibold text-slate-900">{report.pet.name}</p>
                    <p className="text-xs uppercase tracking-wide text-slate-500">{report.pet.species}</p>
                    <p className="text-sm text-slate-700">{report.district || report.province || '-'}</p>
                    <p className="text-xs font-semibold text-orange-500 underline">ดูโพสต์</p>
                  </div>
                </Link>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
};
