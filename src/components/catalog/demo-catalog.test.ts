import { demoCatalog, demoCatalogByPath, demoCategories, demoDocumentTitle } from './demo-catalog';

describe('demo catalog', () => {
  it('has unique, well-formed entries', () => {
    const paths = demoCatalog.map((item) => item.path);

    expect(new Set(paths).size).toBe(paths.length);
    expect(demoCatalogByPath.size).toBe(demoCatalog.length);

    demoCatalog.forEach((item) => {
      expect(item.path.startsWith('/')).toBe(true);
      expect(item.title.trim().length).toBeGreaterThan(0);
      expect(item.description.trim().length).toBeGreaterThan(0);
      expect(item.tags.length).toBeGreaterThan(0);
      expect(demoCategories).toContain(item.category);
    });
  });

  it('builds document titles from the route', () => {
    expect(demoDocumentTitle('/components/data-grid')).toBe('DataGrid · Nebular React Demo');
    expect(demoDocumentTitle('/components/data-grid/')).toBe('DataGrid · Nebular React Demo');
    expect(demoDocumentTitle('/unknown')).toBe('Nebular React Demo');
  });

  it('marks expensive third-party integrations as opt-in for browser checks', () => {
    const excluded = demoCatalog.filter((item) => item.a11y === false);

    expect(excluded.map((item) => item.path)).toEqual(
      expect.arrayContaining([
        '/maps/google-maps',
        '/maps/leaflet-maps',
        '/maps/bubble-maps',
        '/charts/echarts',
        '/charts/chartsjs',
        '/editors/ckeditor',
        '/editors/tinymce'
      ])
    );
  });
});
