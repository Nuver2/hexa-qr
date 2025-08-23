import React, { useState, useMemo } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Save, 
  Search, 
  Filter, 
  Grid3x3, 
  List, 
  Star, 
  StarOff, 
  Download, 
  Upload, 
  Trash2, 
  Copy,
  Tag,
  Clock,
  TrendingUp,
  Sparkles
} from 'lucide-react';
import { industryPresets, industryCategories, getPresetsByIndustry, getFeaturedPresets, searchPresets, IndustryPreset } from './industry-presets';

export interface SavedTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  tags: string[];
  createdAt: string;
  lastUsed?: string;
  usageCount: number;
  isFavorite: boolean;
  style: any;
  data: any;
}

interface EnhancedTemplateManagerProps {
  savedTemplates: SavedTemplate[];
  onLoadTemplate: (template: SavedTemplate | IndustryPreset) => void;
  onDeleteTemplate: (id: string) => void;
  onSaveTemplate: (template: Omit<SavedTemplate, 'id' | 'createdAt' | 'usageCount'>) => void;
  onToggleFavorite: (id: string) => void;
  currentStyle: any;
  currentData: any;
}

export const EnhancedTemplateManager: React.FC<EnhancedTemplateManagerProps> = ({
  savedTemplates,
  onLoadTemplate,
  onDeleteTemplate,
  onSaveTemplate,
  onToggleFavorite,
  currentStyle,
  currentData
}) => {
  const [activeTab, setActiveTab] = useState('presets');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('All Industries');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [newTemplateName, setNewTemplateName] = useState('');
  const [newTemplateDescription, setNewTemplateDescription] = useState('');
  const [newTemplateCategory, setNewTemplateCategory] = useState('Business');
  const [newTemplateTags, setNewTemplateTags] = useState('');

  // Filter and search logic
  const filteredPresets = useMemo(() => {
    let presets = searchQuery ? searchPresets(searchQuery) : getPresetsByIndustry(selectedIndustry);
    return presets;
  }, [searchQuery, selectedIndustry]);

  const filteredTemplates = useMemo(() => {
    let templates = savedTemplates;
    
    if (searchQuery) {
      templates = templates.filter(template => 
        template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        template.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        template.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }
    
    if (selectedCategory !== 'All') {
      if (selectedCategory === 'Favorites') {
        templates = templates.filter(template => template.isFavorite);
      } else {
        templates = templates.filter(template => template.category === selectedCategory);
      }
    }
    
    return templates.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [savedTemplates, searchQuery, selectedCategory]);

  const popularTemplates = useMemo(() => {
    return [...savedTemplates]
      .sort((a, b) => b.usageCount - a.usageCount)
      .slice(0, 6);
  }, [savedTemplates]);

  const recentTemplates = useMemo(() => {
    return [...savedTemplates]
      .sort((a, b) => new Date(b.lastUsed || b.createdAt).getTime() - new Date(a.lastUsed || a.createdAt).getTime())
      .slice(0, 6);
  }, [savedTemplates]);

  const templateCategories = useMemo(() => {
    const categories = ['All', 'Favorites', ...new Set(savedTemplates.map(t => t.category))];
    return categories;
  }, [savedTemplates]);

  const handleSaveTemplate = () => {
    if (!newTemplateName.trim()) return;
    
    const template: Omit<SavedTemplate, 'id' | 'createdAt' | 'usageCount'> = {
      name: newTemplateName,
      description: newTemplateDescription,
      category: newTemplateCategory,
      tags: newTemplateTags.split(',').map(tag => tag.trim()).filter(Boolean),
      isFavorite: false,
      style: currentStyle,
      data: currentData
    };
    
    onSaveTemplate(template);
    setShowSaveDialog(false);
    setNewTemplateName('');
    setNewTemplateDescription('');
    setNewTemplateTags('');
  };

  const PresetCard: React.FC<{ preset: IndustryPreset }> = ({ preset }) => (
    <Card className="group hover:shadow-glow hover:scale-[1.01] transition-all duration-300 cursor-pointer h-full bg-card/50 backdrop-blur-sm border-primary/10 hover:border-primary/20" onClick={() => onLoadTemplate(preset)}>
      <CardContent className="p-5 h-full flex flex-col">
        {/* Header with consistent height and better spacing */}
        <div className="flex items-start justify-between mb-4 min-h-[70px]">
          <div className="flex-1 mr-2">
            <div className="flex items-center gap-2 mb-2">
              <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors text-base leading-tight">
                {preset.name}
              </h4>
              {preset.featured && (
                <Star className="w-4 h-4 text-yellow-500 fill-current flex-shrink-0" />
              )}
            </div>
            <p className="text-sm text-muted-foreground mb-3 line-clamp-2 leading-relaxed">{preset.description}</p>
            <Badge variant="secondary" className="text-xs px-2.5 py-1 font-medium bg-secondary/80">
              {preset.industry}
            </Badge>
          </div>
        </div>
        
        {/* Tags with better spacing and alignment */}
        <div className="flex flex-wrap gap-1.5 mb-4 min-h-[32px]">
          {preset.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs px-2 py-1 bg-muted/30 border-muted-foreground/20">
              {tag}
            </Badge>
          ))}
          {preset.tags.length > 3 && (
            <Badge variant="outline" className="text-xs px-2 py-1 bg-muted/30 border-muted-foreground/20">
              +{preset.tags.length - 3}
            </Badge>
          )}
        </div>
        
        {/* Enhanced QR preview with perfect alignment and better styling */}
        <div className="flex-1 flex items-center justify-center mt-auto">
          <div className="w-full aspect-square bg-background/80 border border-border/40 rounded-xl relative overflow-hidden shadow-sm group-hover:shadow-md transition-shadow">
            <div 
              className="absolute inset-3 rounded-lg transition-all duration-300 group-hover:scale-105" 
              style={{
                background: preset.style.backgroundGradient ? 
                  `${preset.style.backgroundGradient.type}-gradient(${preset.style.backgroundGradient.rotation}deg, ${
                    preset.style.backgroundGradient.colorStops.map(stop => `${stop.color} ${stop.offset}%`).join(', ')
                  })` : preset.style.backgroundColor || 'hsl(var(--background))',
                borderRadius: `${preset.style.borderRadius || 0}px`,
                border: preset.style.borderWidth ? `${preset.style.borderWidth}px solid ${preset.style.borderColor}` : 'none',
                boxShadow: preset.style.shadowEnabled ? 
                  `${preset.style.shadowOffsetX || 0}px ${preset.style.shadowOffsetY || 0}px ${preset.style.shadowBlur || 0}px ${preset.style.shadowColor}` : 'none'
              }}
            >
              {/* Improved QR code pattern with better spacing */}
              <div className="w-full h-full p-3 flex items-center justify-center">
                <div className="grid grid-cols-5 gap-[2px] w-12 h-12">
                  {/* Corner squares */}
                  <div 
                    className="col-span-2 row-span-2"
                    style={{
                      backgroundColor: preset.style.cornersSquareColor,
                      borderRadius: preset.style.cornersSquareType === 'extra-rounded' ? '4px' : 
                                   preset.style.cornersSquareType === 'dot' ? '50%' : '2px'
                    }}
                  />
                  <div className="w-full h-full" style={{ backgroundColor: preset.style.dotsColor, borderRadius: getShapeRadius(preset.style.dotsType) }} />
                  <div 
                    className="col-span-2 row-span-2"
                    style={{
                      backgroundColor: preset.style.cornersSquareColor,
                      borderRadius: preset.style.cornersSquareType === 'extra-rounded' ? '4px' : 
                                   preset.style.cornersSquareType === 'dot' ? '50%' : '2px'
                    }}
                  />
                  
                  {/* Data dots pattern */}
                  {Array.from({ length: 15 }).map((_, i) => (
                    <div
                      key={i}
                      className="w-full h-full"
                      style={{
                        backgroundColor: Math.random() > 0.3 ? preset.style.dotsColor : 'transparent',
                        borderRadius: getShapeRadius(preset.style.dotsType)
                      }}
                    />
                  ))}
                  
                  {/* Bottom corner */}
                  <div 
                    className="col-span-2 row-span-2"
                    style={{
                      backgroundColor: preset.style.cornersSquareColor,
                      borderRadius: preset.style.cornersSquareType === 'extra-rounded' ? '4px' : 
                                   preset.style.cornersSquareType === 'dot' ? '50%' : '2px'
                    }}
                  />
                  <div className="col-span-3" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  // Helper function for shape radius
  const getShapeRadius = (shapeType: string) => {
    switch (shapeType) {
      case 'classy-rounded': return '2px';
      case 'extra-rounded': return '3px';
      case 'dots': return '50%';
      default: return '0px';
    }
  };

  const TemplateCard: React.FC<{ template: SavedTemplate }> = ({ template }) => (
    <Card className="group hover:shadow-glow hover:scale-[1.01] transition-all duration-300 h-full bg-card/50 backdrop-blur-sm border-primary/10 hover:border-primary/20">
      <CardContent className="p-5 h-full flex flex-col">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1 mr-2">
            <div className="flex items-center gap-2 mb-2">
              <h4 className="font-semibold text-foreground text-base leading-tight">{template.name}</h4>
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleFavorite(template.id);
                }}
                className="p-1 h-auto hover:bg-muted/50"
              >
                {template.isFavorite ? (
                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                ) : (
                  <StarOff className="w-4 h-4 text-muted-foreground hover:text-yellow-500" />
                )}
              </Button>
            </div>
            <p className="text-sm text-muted-foreground mb-3 line-clamp-2 leading-relaxed">{template.description}</p>
            <div className="flex items-center gap-3 text-xs text-muted-foreground bg-muted/20 rounded-md px-2 py-1">
              <div className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {new Date(template.createdAt).toLocaleDateString()}
              </div>
              {template.usageCount > 0 && (
                <div className="flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  {template.usageCount} uses
                </div>
              )}
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onLoadTemplate(template)}
              className="p-2 h-8 w-8 hover:bg-primary/10 border-primary/20"
              title="Load Template"
            >
              <Download className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                onDeleteTemplate(template.id);
              }}
              className="p-2 h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10 border-destructive/20"
              title="Delete Template"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-1.5 mb-4">
          <Badge variant="secondary" className="text-xs px-2.5 py-1 font-medium bg-secondary/80">
            {template.category}
          </Badge>
          {template.tags.slice(0, 2).map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs px-2 py-1 bg-muted/30 border-muted-foreground/20">
              {tag}
            </Badge>
          ))}
          {template.tags.length > 2 && (
            <Badge variant="outline" className="text-xs px-2 py-1 bg-muted/30 border-muted-foreground/20">
              +{template.tags.length - 2}
            </Badge>
          )}
        </div>
        
        <div className="flex-1 flex items-center justify-center mt-auto">
          <div className="w-full aspect-square bg-background/80 border border-border/40 rounded-xl relative overflow-hidden shadow-sm">
            <div className="absolute inset-3 rounded-lg bg-muted/30 backdrop-blur-sm">
              <div className="w-full h-full p-3 flex items-center justify-center">
                <div className="w-12 h-12 grid grid-cols-3 gap-1">
                  {Array.from({ length: 9 }).map((_, i) => (
                    <div
                      key={i}
                      className="w-full h-full bg-foreground/70 rounded-sm group-hover:bg-primary/70 transition-colors"
                      style={{
                        animationDelay: `${i * 0.1}s`
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Templates & Presets</h3>
          <p className="text-sm text-muted-foreground">Browse industry presets or manage your saved templates</p>
        </div>
        
        {/* Button Row */}
        <div className="border-t border-border/20 pt-4">
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
            >
              {viewMode === 'grid' ? <List className="w-4 h-4" /> : <Grid3x3 className="w-4 h-4" />}
            </Button>
            <Button
              onClick={() => setShowSaveDialog(true)}
              size="sm"
              className="flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              Save Current
          </Button>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search templates and presets..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={selectedIndustry} onValueChange={setSelectedIndustry}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Select industry" />
          </SelectTrigger>
          <SelectContent>
            {industryCategories.map((industry) => (
              <SelectItem key={industry} value={industry}>
                {industry}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="presets">Industry Presets</TabsTrigger>
          <TabsTrigger value="saved">My Templates</TabsTrigger>
          <TabsTrigger value="popular">Popular</TabsTrigger>
          <TabsTrigger value="recent">Recent</TabsTrigger>
        </TabsList>

        {/* Industry Presets */}
        <TabsContent value="presets" className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              {filteredPresets.length} industry presets found
            </p>
            {getFeaturedPresets().length > 0 && (
              <Badge variant="outline" className="flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                Featured Available
              </Badge>
            )}
          </div>
          
          <div className={`grid gap-4 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4' : 'grid-cols-1'}`}>
            {filteredPresets.map((preset) => (
              <PresetCard key={preset.id} preset={preset} />
            ))}
          </div>
          
          {filteredPresets.length === 0 && (
            <div className="text-center py-12">
              <Sparkles className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h4 className="text-lg font-medium text-foreground mb-2">No presets found</h4>
              <p className="text-muted-foreground">Try adjusting your search or industry filter</p>
            </div>
          )}
        </TabsContent>

        {/* Saved Templates */}
        <TabsContent value="saved" className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              {filteredTemplates.length} saved templates
            </p>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                {templateCategories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className={`grid gap-4 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4' : 'grid-cols-1'}`}>
            {filteredTemplates.map((template) => (
              <TemplateCard key={template.id} template={template} />
            ))}
          </div>
          
          {filteredTemplates.length === 0 && (
            <div className="text-center py-12">
              <Save className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h4 className="text-lg font-medium text-foreground mb-2">No templates saved</h4>
              <p className="text-muted-foreground">Save your first template to get started</p>
            </div>
          )}
        </TabsContent>

        {/* Popular Templates */}
        <TabsContent value="popular" className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Most used templates
          </p>
          
          <div className={`grid gap-4 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4' : 'grid-cols-1'}`}>
            {popularTemplates.map((template) => (
              <TemplateCard key={template.id} template={template} />
            ))}
          </div>
          
          {popularTemplates.length === 0 && (
            <div className="text-center py-12">
              <TrendingUp className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h4 className="text-lg font-medium text-foreground mb-2">No usage data yet</h4>
              <p className="text-muted-foreground">Popular templates will appear here based on usage</p>
            </div>
          )}
        </TabsContent>

        {/* Recent Templates */}
        <TabsContent value="recent" className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Recently used templates
          </p>
          
          <div className={`grid gap-4 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
            {recentTemplates.map((template) => (
              <TemplateCard key={template.id} template={template} />
            ))}
          </div>
          
          {recentTemplates.length === 0 && (
            <div className="text-center py-12">
              <Clock className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h4 className="text-lg font-medium text-foreground mb-2">No recent activity</h4>
              <p className="text-muted-foreground">Recently used templates will appear here</p>
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Save Template Dialog */}
      {showSaveDialog && (
        <Card className="fixed inset-4 z-50 bg-background border shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold">Save Template</h3>
              <Button variant="ghost" onClick={() => setShowSaveDialog(false)}>×</Button>
            </div>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="template-name">Template Name</Label>
                <Input
                  id="template-name"
                  value={newTemplateName}
                  onChange={(e) => setNewTemplateName(e.target.value)}
                  placeholder="Enter template name"
                />
              </div>
              
              <div>
                <Label htmlFor="template-description">Description</Label>
                <Input
                  id="template-description"
                  value={newTemplateDescription}
                  onChange={(e) => setNewTemplateDescription(e.target.value)}
                  placeholder="Enter template description"
                />
              </div>
              
              <div>
                <Label htmlFor="template-category">Category</Label>
                <Select value={newTemplateCategory} onValueChange={setNewTemplateCategory}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {industryCategories.filter(c => c !== 'All Industries').map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="template-tags">Tags (comma-separated)</Label>
                <Input
                  id="template-tags"
                  value={newTemplateTags}
                  onChange={(e) => setNewTemplateTags(e.target.value)}
                  placeholder="professional, modern, gradient"
                />
              </div>
              
              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setShowSaveDialog(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSaveTemplate} disabled={!newTemplateName.trim()}>
                  Save Template
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default EnhancedTemplateManager;