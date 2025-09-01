// import type { Core } from '@strapi/strapi';

export default {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  async bootstrap({ strapi }) {
    console.log('🔧 Configuring API permissions...');
    
    try {
      // Get public role
      const publicRole = await strapi
        .query('plugin::users-permissions.role')
        .findOne({ where: { name: 'Public' } });

      if (!publicRole) {
        console.log('❌ Public role not found');
        return;
      }

      // Content types to make public
      const contentTypes = [
        { name: 'service', actions: ['find', 'findOne'] },
        { name: 'team-member', actions: ['find', 'findOne'] }, 
        { name: 'blog-post', actions: ['find', 'findOne'] },
        { name: 'testimonial', actions: ['find', 'findOne'] },
        { name: 'contact-form', actions: ['find', 'findOne', 'create'] },
        { name: 'subscriber', actions: ['find', 'findOne', 'create'] },
        { name: 'company-info', actions: ['find'] },
        { name: 'hero-slide', actions: ['find', 'findOne'] }
      ];

      for (const contentType of contentTypes) {
        for (const action of contentType.actions) {
          const actionName = `api::${contentType.name}.${contentType.name}.${action}`;
          
          // Try to find existing permission
          const existingPermission = await strapi
            .query('plugin::users-permissions.permission')
            .findOne({
              where: {
                role: publicRole.id,
                action: actionName,
              },
            });

          if (existingPermission) {
            // Update existing permission
            await strapi.query('plugin::users-permissions.permission').update({
              where: { id: existingPermission.id },
              data: { enabled: true },
            });
          } else {
            // Create new permission
            await strapi.query('plugin::users-permissions.permission').create({
              data: {
                role: publicRole.id,
                action: actionName,
                enabled: true,
              },
            });
          }
        }
        console.log(`✅ Configured permissions for ${contentType.name}`);
      }

      console.log('🎉 All API permissions configured successfully!');
    } catch (error) {
      console.error('❌ Error configuring permissions:', error.message);
    }
  },
};
